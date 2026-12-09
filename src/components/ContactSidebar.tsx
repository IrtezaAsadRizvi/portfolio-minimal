import Link from "next/link";
import { getContent, type Locale } from "@/lib/i18n";
import Icon from "./Icon";
import Panel from "./Panel";

export default function ContactSidebar({ locale }: { locale: Locale }) {
  const { connect, status } = getContent(locale).contact;
  return (
    <div className="flex flex-col gap-12">
      <section>
        <h2 className="text-h2 text-primary">{connect.sectionTitle}</h2>
        <ul className="rows mt-8">
          {connect.links.map((link) => {
            const isExternal = link.href.startsWith("http");
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
                  className="row-link py-0! h-12 flex items-center justify-between"
                >
                  <span className="row-title text-sm font-medium text-primary">{link.label}</span>
                  <Icon name="arrowUpRight" size={16} className="arrow text-on-surface-variant" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <Panel>
      <section className="p-6">
        <h2 className="font-sans text-h3 font-medium text-primary flex items-center gap-2.5">
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent" />
          {status.sectionTitle}
          <span className="label">{status.label}</span>
        </h2>
        <p className="mt-3 text-sm text-on-surface-variant font-mono whitespace-pre-line" dir="ltr">
          {status.details}
        </p>
      </section>
      </Panel>
    </div>
  );
}
