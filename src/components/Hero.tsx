import { getContent, type Locale } from "@/lib/i18n";

// The home page's head: the name, the story, then where to find me.
export default function Hero({ locale }: { locale: Locale }) {
  const { common } = getContent(locale);
  const { heading, description, socials } = common.hero;
  const paragraphs = Array.isArray(description) ? description : [description];
  const [lead, ...rest] = paragraphs;

  return (
    <header>
      <p className="label flex items-center gap-2 mb-6 enter-item" style={{ animationDelay: "0ms" }}>
        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent" />
        {common.navigation.availableForWork}
      </p>
      <h1 className="text-h1 text-primary">
        <span className="enter-mask">
          <span>{heading}</span>
        </span>
      </h1>

      <p className="mt-8 text-lead text-on-surface max-w-[62ch] enter-item">{lead}</p>
      {rest.length > 0 && (
        <div className="mt-5 space-y-4 enter-item" style={{ ["--i" as string]: 1 }}>
          {rest.map((paragraph, index) => (
            <p key={index} className="text-on-surface-variant max-w-[62ch]">
              {paragraph}
            </p>
          ))}
        </div>
      )}

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 enter-item" style={{ ["--i" as string]: 2 }}>
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center h-11 text-[15px] font-medium text-on-surface-variant hover:text-primary nav-link"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
