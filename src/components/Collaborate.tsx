import Link from "next/link";
import { getContent, localePath, type Locale } from "@/lib/i18n";
import Button from "./Button";
import Icon from "./Icon";
import ResumeSlide from "./ResumeSlide";

// The home page's sidebar: the offer, the two actions, and every place to find me.
// On desktop it stays in view while the page scrolls.
export default function Collaborate({ locale }: { locale: Locale }) {
  const { sectionTitle, description, cta, socials } = getContent(locale).common.collaborate;
  return (
    <aside className="lg:sticky lg:top-[calc(var(--nav)+32px)] enter-item" style={{ ["--i" as string]: 1 }}>
      <h2 className="label font-sans!">{sectionTitle}</h2>
      <p className="mt-5 text-on-surface max-w-[40ch]">{description}</p>

      {/* The two actions stacked at one width, drawn at 85% of the kit's largest size. */}
      <div className="mt-7 flex w-full max-w-72 flex-col gap-3 [zoom:0.85]">
        <Button href={cta.primary.href} className="h-24! w-full text-xl!">
          {cta.primary.label}
        </Button>
        <ResumeSlide
          href={cta.secondary.href}
          label={locale === "en" ? "Slide for Resume" : cta.secondary.label}
        />
      </div>

      <ul className="mt-9 border-t border-outline-variant/60">
        {socials.map((social) => {
          const isExternal = social.href.startsWith("http");
          const href = isExternal ? social.href : localePath(locale, social.href);
          return (
            <li key={social.label} className="border-b border-outline-variant/60">
              <Link
                href={href}
                {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
                className="row-link py-0! h-12 flex items-center justify-between"
              >
                <span className="row-title font-medium text-primary">{social.label}</span>
                <Icon
                  name={social.icon === "mail" ? "mail" : "arrowUpRight"}
                  size={16}
                  className={`text-on-surface-variant ${social.icon === "mail" ? "" : "arrow"}`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
