import { getContent, type Locale } from "@/lib/i18n";
import Panel from "./Panel";

export default function SystemMeta({ locale }: { locale: Locale }) {
  const { systemStatus, environment, publicKey } = getContent(locale).contact;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-16" dir="ltr">
      <Panel>
      <section className="p-6">
        <h2 className="font-sans text-h3 font-medium text-primary mb-3">{systemStatus.sectionTitle}</h2>
        <div className="font-mono text-sm space-y-1 text-on-surface-variant">
          <p className="flex items-center gap-2.5 text-on-surface">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent" />
            {systemStatus.online}
          </p>
          {systemStatus.details.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </section>
      </Panel>

      <Panel>
      <section className="p-6">
        <h2 className="font-sans text-h3 font-medium text-primary mb-3">{environment.sectionTitle}</h2>
        <div className="font-mono text-sm space-y-1 text-on-surface-variant">
          {environment.entries.map((entry) => (
            <p key={entry.key}>
              <span className="text-accent">{entry.key}:</span> {entry.value}
            </p>
          ))}
        </div>
      </section>
      </Panel>

      <Panel className="sm:col-span-2 min-w-0">
      <section className="p-6">
        <h2 className="font-sans text-h3 font-medium text-primary mb-3">{publicKey.sectionTitle}</h2>
        <pre className="font-mono text-sm leading-relaxed text-on-surface-variant overflow-x-auto">
          <code>{publicKey.content}</code>
        </pre>
      </section>
      </Panel>
    </div>
  );
}
