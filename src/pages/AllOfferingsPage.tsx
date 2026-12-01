import { Navigate, useParams } from "react-router";
import { narrativeMap } from "../data/content";
import Breadcrumb from "../components/Breadcrumb";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import OfferingCard from "../components/OfferingCard";

const HEADING = "'Sora', -apple-system, BlinkMacSystemFont, sans-serif";
const MONO = "'Roboto Mono', monospace";

export default function AllOfferingsPage() {
  const { narrativeId = "" } = useParams();
  const narrative = narrativeMap[narrativeId];

  if (!narrative) return <Navigate to="/" replace />;

  const offeringCount = narrative.categories.reduce((total, category) => total + category.offerings.length, 0);
  const background = narrativeId === "techno" ? "#0F172A" : "#1e2530";

  return (
    <div className="min-h-screen" style={{ backgroundColor: background, color: "#e8e6e1" }}>
      <Nav narrativeId={narrativeId} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <Breadcrumb
          accent={narrative.accent}
          crumbs={[
            { label: "Kahvi 2050", href: "/" },
            { label: narrative.name, href: `/${narrativeId}` },
            { label: "All offerings" },
          ]}
        />

        <header className="pb-10 border-b border-[#3a4450]">
          <p
            className="text-[10px] font-semibold tracking-[0.3em] uppercase"
            style={{ color: narrative.accent, fontFamily: MONO }}
          >
            {narrative.name} / Full catalogue
          </p>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h1
              className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em]"
              style={{ fontFamily: HEADING }}
            >
              All offerings
            </h1>
            <p className="text-xs text-[#e8e6e1]/40" style={{ fontFamily: MONO }}>
              {offeringCount} offering{offeringCount === 1 ? "" : "s"} across {narrative.categories.length} categories
            </p>
          </div>
        </header>

        <div className="space-y-16 py-12">
          {narrative.categories.map((category) => (
            <section key={category.id}>
              <div className="mb-6 flex items-center gap-4">
                <h2
                  className="text-sm font-semibold tracking-[0.16em] uppercase shrink-0"
                  style={{ color: narrative.accent, fontFamily: MONO }}
                >
                  {category.name}
                </h2>
                <div className="h-px flex-1 bg-[#3a4450]" />
                <span className="text-[10px] text-[#e8e6e1]/30" style={{ fontFamily: MONO }}>
                  {category.offerings.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.offerings.map((offering) => (
                  <OfferingCard
                    key={offering.id}
                    offering={offering}
                    href={`/${narrativeId}/${category.id}/${offering.id}`}
                    accent={narrative.accent}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer accent={narrative.accent} />
    </div>
  );
}
