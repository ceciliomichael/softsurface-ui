import { Card } from "../../../../../packages/ui/src";
import { LuBot, LuArrowUpRight } from "react-icons/lu";
import { Code } from "../reference/ExamplePreview";
import s from "./DocsPages.module.css";

export function AgentResources() {
  return (
    <Card id="install-skill" className={s.skillCard}>
      <div className={s.skillTitle}>
        <LuBot size={23} />
        <div>
          <h2>SoftSurfaceUI</h2>
          <p>Official agent skill · one installation</p>
        </div>
      </div>

      <Code
        language="bash"
        code="npx skills add ceciliomichael/softsurface-ui --skill softsurface-ui"
      />
      <a className={s.inlineLink} href="/skills/softsurface-ui/SKILL.md">
        View SKILL.md <LuArrowUpRight size={14} />
      </a>
    </Card>
  );
}
