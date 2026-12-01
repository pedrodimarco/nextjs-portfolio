import Layout from "../components/layout";

export default function Privacy() {
  return (
    <Layout title="Privacy — Pedro Di Marco" canonicalPath="/privacy">
      <article>
        <h1>Privacy</h1>
        <p>
          This site uses Umami Analytics to understand how visitors find and use
          the site, including traffic sources such as LinkedIn and GitHub. Umami
          Analytics does not use cookies. It processes information such as page
          visits, referral sources, browser and device details, and IP addresses
          to produce analytics. IP addresses are not stored in its analytics
          session records.
        </p>
        <p>
          The site also uses Vercel Web Analytics and Speed Insights to measure
          traffic and performance. Google Fonts provides the site&apos;s typeface.
          These services receive information needed to provide their services.
        </p>
        <p>
          For questions about privacy, contact Pedro Di Marco at{" "}
          <a href="mailto:pdimarco97@gmail.com">pdimarco97@gmail.com</a>.
        </p>
      </article>
    </Layout>
  );
}
