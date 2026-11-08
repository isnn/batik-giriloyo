import { Link } from "react-router-dom";
import { useContent, useLang } from "../lib/i18n";
import { fill } from "../lib/lang";
import { moreItems, navItems, type NavKey } from "./navItems";
import MoreMenu from "./MoreMenu";
import Wordmark from "./Wordmark";

const YEAR = new Date().getFullYear();

export default function Footer({ active }: { active?: NavKey }) {
  const t = useContent();
  const lang = useLang();
  const [owner, org] = fill(t.footer.copy, { year: YEAR }).split(" / ");
  return (
    <footer className="border-t border-gold/25 bg-forest-footer text-paper">
      <div className="container-site flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:py-10">
        <Link
          to={`/${lang}/`}
          className="shrink-0 self-start rounded"
          aria-label={`Batik Giriloyo, ${t.nav.home}`}
        >
          <Wordmark inverse />
        </Link>
        <nav aria-label={t.common.footerNav}>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm xl:gap-x-8 xl:text-[0.9375rem]">
            {navItems(lang, t).map((item) => (
              <li key={item.key}>
                <Link
                  to={item.to}
                  aria-current={item.key === active ? "true" : undefined}
                  className={`inline-flex min-h-11 items-center border-b-2 ${
                    item.key === active
                      ? "border-ochre"
                      : "border-transparent hover:border-paper/50"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <MoreMenu label={t.nav.more} items={moreItems(lang, t)} active={active === "more"} placement="up" />
          </ul>
        </nav>
        <p className="text-xs text-paper/80 lg:text-right xl:text-sm">
          {owner}
          <br />
          {org}
        </p>
      </div>
    </footer>
  );
}
