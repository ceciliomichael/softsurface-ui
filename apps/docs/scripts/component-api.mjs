import path from "node:path";
import ts from "typescript";

// Extract library-owned props from the actual component declarations. Native
// React/DOM props are documented as inherited, not duplicated in every table.
export function createApiReader(root, registry) {
  const ui = path.join(root, "packages/ui");
  const entries = [
    ...new Set(
      Object.values(registry.components).map((entry) =>
        path.join(ui, "src", entry.entry),
      ),
    ),
  ];
  const program = ts.createProgram(entries, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    esModuleInterop: true,
  });
  const checker = program.getTypeChecker();
  return (entry, name) => {
    const source = program.getSourceFile(path.join(ui, "src", entry.entry));
    if (!source)
      throw new Error("Missing component declaration: " + entry.entry);
    const module = checker.getSymbolAtLocation(source);
    const symbol = checker
      .getExportsOfModule(module)
      .find((s) => s.name === name);
    if (!symbol) return { typeName: "", props: [] };
    const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
    const signature = checker
      .getTypeOfSymbolAtLocation(symbol, declaration)
      .getCallSignatures()[0];
    const parameter = signature?.parameters[0];
    if (!parameter) return { typeName: "", props: [] };
    const parameterType = checker.getTypeOfSymbolAtLocation(
      parameter,
      declaration,
    );
    const typeName =
      declaration.parameters?.[0]?.type?.getText() ??
      parameterType.aliasSymbol?.name ??
      parameterType.symbol?.name ??
      "";
    const defaults = new Map();
    const binding = declaration.parameters?.[0]?.name;
    if (binding && ts.isObjectBindingPattern(binding)) {
      for (const item of binding.elements)
        if (item.initializer)
          defaults.set(
            item.propertyName?.getText() ?? item.name.getText(),
            item.initializer.getText(),
          );
    }
    const branches = parameterType.isUnion()
      ? parameterType.types
      : [parameterType];
    const allProps = new Map(
      branches
        .flatMap((branch) => checker.getPropertiesOfType(branch))
        .map((prop) => [prop.name, prop]),
    );
    const props = [...allProps.values()].flatMap((prop) => {
      const member = prop.declarations?.find((d) =>
        d
          .getSourceFile()
          .fileName.replaceAll("\\", "/")
          .includes("/packages/ui/src/"),
      );
      if (!member) return [];
      const type = checker.getTypeOfSymbolAtLocation(prop, member);
      const alternatives = branches.flatMap((branch) => {
        const property = checker.getPropertyOfType(branch, prop.name);
        return property
          ? [checker.getTypeOfSymbolAtLocation(property, member)]
          : [];
      });
      const display = [
        ...new Set(
          (alternatives.length ? alternatives : [type]).map((t) =>
            checker.typeToString(
              t,
              member,
              ts.TypeFormatFlags.NoTruncation |
                ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
            ),
          ),
        ),
      ].join(" | ");
      const optional = branches.some((branch) => {
        const property = checker.getPropertyOfType(branch, prop.name);
        return !property || !!(property.flags & ts.SymbolFlags.Optional);
      });
      const conditional =
        branches.length > 1 &&
        branches.some((branch) => {
          const property = checker.getPropertyOfType(branch, prop.name);
          return !property || !!(property.flags & ts.SymbolFlags.Optional);
        }) &&
        branches.some((branch) => {
          const property = checker.getPropertyOfType(branch, prop.name);
          return property && !(property.flags & ts.SymbolFlags.Optional);
        });
      return [
        {
          name: prop.name,
          type: display,
          defaultValue:
            defaults.get(prop.name) ??
            (conditional ? "conditional" : optional ? "optional" : "required"),
          description: ts.displayPartsToString(
            prop.getDocumentationComment(checker),
          ),
        },
      ];
    });
    return { typeName, props };
  };
}
