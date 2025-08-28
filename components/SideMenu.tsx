// components/SideMenu.tsx
import Link from "next/link";

export type MenuItem = {
  href: string;
  title: string;
  subtitle?: string;
};

export default function SideMenu({
  show,
  items,
  title = "メニュー",
  activeHref,
}: {
  show: boolean;
  items: MenuItem[];
  title?: string;
  activeHref?: string;
}) {
  return (
    <aside
      className={`aa-menu ${show ? "aa-menu--visible" : ""}`}
      aria-label={title}
    >
      <div className="aa-menu__header">
        <span className="aa-menu__logoDot" aria-hidden="true" />
        <span className="aa-menu__titleText">{title}</span>
      </div>

      <ul className="aa-menu__list">
        {items.map((it) => {
          const isActive = activeHref && activeHref === it.href;
          return (
            <li key={it.href} className="aa-menu__item">
              {/* onClickCapture で拾えるように href と data-href を両方載せる */}
              <Link
                href={it.href}
                className={`aa-menu__link ${isActive ? "is-active" : ""}`}
                data-href={it.href}
              >
                <span className="aa-menu__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M4 7h16v10H4z" stroke="currentColor" strokeWidth="2" />
                    <path d="M8 17h8" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>

                <span className="aa-menu__text">
                  <span className="aa-menu__title">{it.title}</span>
                  {it.subtitle && (
                    <span className="aa-menu__sub">{it.subtitle}</span>
                  )}
                </span>

                <span className="aa-menu__chev" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 18L15 12L9 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <span className="aa-menu__underline" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
