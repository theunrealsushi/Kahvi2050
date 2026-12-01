import EditorialPage from "../components/EditorialPage";

const sectionTitle = "text-sm font-semibold tracking-[0.16em] uppercase text-[#d4b84a]";
const sectionCopy = "mt-4 text-sm leading-7 text-[#e8e6e1]/60";

export default function AboutPage() {
  return (
    <EditorialPage
      eyebrow="About the project"
      title="About Kahvi 2050"
      intro="Kahvi 2050 is a speculative catalogue of products, services, communities and rituals set in Helsinki in 2050. It uses coffee to make distant social and environmental questions tangible, everyday and open to discussion."
    >
      <section>
        <h2 className={sectionTitle}>Three possible futures</h2>
        <p className={sectionCopy}>
          The catalogue is organised around three parallel narratives: Regulated, Technosolutionist and Crafted.
          They are not forecasts or preferred outcomes. Each is a design-fiction lens that makes different values,
          tensions and trade-offs visible.
        </p>
      </section>

      <section>
        <h2 className={sectionTitle}>Why coffee?</h2>
        <p className={sectionCopy}>
          Coffee is woven into Finnish routines, workplaces and social life, while depending on distant landscapes,
          labour and supply chains. Following one familiar cup reveals questions of extraction, scarcity, technology,
          care and responsibility.
        </p>
      </section>

      <section>
        <h2 className={sectionTitle}>A co-created catalogue</h2>
        <p className={sectionCopy}>
          The offerings were developed through participatory design-fiction workshops with coffee businesses,
          industry professionals and coffee enthusiasts. Creator credits on individual offerings acknowledge the
          collaborators who shaped those ideas.
        </p>
      </section>

      <section>
        <h2 className={sectionTitle}>Project context</h2>
        <p className={sectionCopy}>
          Kahvi 2050 forms part of Sushmita Charlu’s wider project, Imagining a Post-Extractive Coffee Culture in
          Finland. The catalogue is an invitation to question what should be preserved, transformed or left behind.
        </p>
      </section>
    </EditorialPage>
  );
}
