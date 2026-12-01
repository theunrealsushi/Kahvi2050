import EditorialPage from "../components/EditorialPage";

const sectionTitle = "text-sm font-semibold tracking-[0.16em] uppercase text-[#d4b84a]";
const sectionCopy = "mt-4 text-sm leading-7 text-[#e8e6e1]/60";

export default function DataRightsPage() {
  return (
    <EditorialPage
      eyebrow="Catalogue protocol"
      title="Data Rights"
      intro="Kahvi 2050 is a speculative design experience, not a functioning marketplace. The identities, verification systems, purchases and product-passport interactions presented in the catalogue are fictional."
    >
      <section>
        <h2 className={sectionTitle}>Information you provide</h2>
        <p className={sectionCopy}>
          This prototype does not ask you to create an account, submit an identity, enter payment details or provide
          health information. Buttons and verification sequences are narrative interactions and do not complete
          real transactions.
        </p>
      </section>

      <section>
        <h2 className={sectionTitle}>Browser storage</h2>
        <p className={sectionCopy}>
          The site stores one temporary session preference in your browser to remember whether you dismissed the
          Legacy Environment notice. It expires when the browser session ends and is not used to build a profile.
        </p>
      </section>

      <section>
        <h2 className={sectionTitle}>Your controls</h2>
        <p className={sectionCopy}>
          You can remove the temporary preference at any time by clearing this site’s session storage or closing
          your browser session. The catalogue does not provide accounts, so there is no account record to access,
          export or delete.
        </p>
      </section>

      <section>
        <h2 className={sectionTitle}>Fictional data systems</h2>
        <p className={sectionCopy}>
          References to biometric checks, personal agents, health profiles, carbon ledgers and digital product
          passports belong to the imagined worlds of 2050. They describe possible consequences of data-intensive
          services rather than systems operating on this website.
        </p>
      </section>
    </EditorialPage>
  );
}
