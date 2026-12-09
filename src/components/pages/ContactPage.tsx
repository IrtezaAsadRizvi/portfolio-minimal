import Aura from "@/components/Aura";
import Navigation from "@/components/Navigation";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import SystemMeta from "@/components/SystemMeta";
import ContactSidebar from "@/components/ContactSidebar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { getContent, localePath, type Locale } from "@/lib/i18n";

export default function ContactPage({ locale }: { locale: Locale }) {
  const dict = getContent(locale);
  const home = dict.common.navigation.links[0]?.label ?? "Home";
  const { header } = dict.contact;
  return (
    <>
      <Breadcrumb
        items={[
          { name: home, href: localePath(locale, "/") },
          { name: header.title, href: localePath(locale, "/contact") },
        ]}
      />
      <Navigation locale={locale} />
      <main>
        <PageHeader title={header.title} description={header.description} />
        {/* The form on the left, the links and status on the right; one column on a phone. */}
        <div className="section relative isolate pb-[var(--padt)]!">
          <Aura />
          <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-16">
            <div className="lg:col-span-8 min-w-0">
              <ContactForm locale={locale} />
              <SystemMeta locale={locale} />
            </div>
            <div className="lg:col-span-4">
              <ContactSidebar locale={locale} />
            </div>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
