import { Chevron } from "../../utilities/Chevron";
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
            {i > 0 && <Chevron className={s.separator} />}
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
