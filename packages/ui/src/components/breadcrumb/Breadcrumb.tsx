import s from "./Breadcrumb.module.css";
export interface BreadcrumbItem {
  label: string;
  href?: string;
}
export function Breadcrumb({
  items,
  label = "Breadcrumb",
}: {
  items: BreadcrumbItem[];
  label?: string;
}) {
  return (
    <nav aria-label={label} className={s.nav}>
      <ol>
        {items.map((item, i) => (
          <li key={i}>
            {i > 0 && (
              <span aria-hidden="true" className={s.separator}>
                /
              </span>
            )}
            {i === items.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : item.href ? (
              <a href={item.href}>{item.label}</a>
            ) : (
              <span>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
