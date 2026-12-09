import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import RecentWork from "@/components/RecentWork";
import LatestWriting from "@/components/LatestWriting";
import AiMegalistBanner from "@/components/AiMegalistBanner";
import Collaborate from "@/components/Collaborate";
import Footer from "@/components/Footer";
import type { Locale } from "@/lib/i18n";

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Navigation locale={locale} />
      <main className="relative isolate pb-[var(--padt)]">
        <div aria-hidden="true" className="ground h-[640px]!" />
        {/* Desktop: the story on the left, the Collaborate sidebar on the right. Phone: one column. */}
        <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-x-12 pt-[calc(var(--nav)+72px)]">
          <div className="lg:col-span-8 min-w-0">
            <Hero locale={locale} />
            <AiMegalistBanner locale={locale} />
            <RecentWork locale={locale} />
            <LatestWriting locale={locale} />
          </div>
          <div className="lg:col-span-4 mt-[var(--padt)] lg:mt-0">
            <Collaborate locale={locale} />
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
