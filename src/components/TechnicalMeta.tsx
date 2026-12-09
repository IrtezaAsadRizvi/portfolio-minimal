import { getContent, type Locale } from "@/lib/i18n";
import Button from "./Button";

// The about page's close: the stack and the availability, side by side.
export default function TechnicalMeta({ locale }: { locale: Locale }) {
  const { coreStack, availability } = getContent(locale).about;
  return (
    <div className="section pb-[var(--padt)]!">
      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-16">
        <section>
          <h2 className="text-h2 text-primary mb-8">{coreStack.sectionTitle}</h2>
          <p className="text-lead text-on-surface max-w-[52ch]">{coreStack.items}</p>
        </section>
        <section>
          <h2 className="text-h2 text-primary mb-8">{availability.sectionTitle}</h2>
          <p className="text-lead text-on-surface max-w-[52ch]">{availability.status}</p>
          <div className="mt-8">
            <Button href={availability.cta.href}>{availability.cta.label}</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
