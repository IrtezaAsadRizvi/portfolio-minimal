import { getContent, type Locale } from "@/lib/i18n";
import Panel from "./Panel";
import Section from "./Section";

export default function WebdevCodeBlock({ locale }: { locale: Locale }) {
  const { filename, lines } = getContent(locale).webdev.codeBlock;
  return (
    <Section className="pt-0!" aura>
      <Panel>
      <figure dir="ltr">
        <figcaption className="label font-mono px-6 py-3 border-b border-outline-variant/40">
          {filename}
        </figcaption>
        <pre className="overflow-x-auto px-6 py-5 text-sm leading-7 font-mono text-on-surface">
          <code>{lines.join("\n")}</code>
        </pre>
      </figure>
      </Panel>
    </Section>
  );
}
