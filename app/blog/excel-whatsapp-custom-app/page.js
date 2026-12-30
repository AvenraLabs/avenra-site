import Link from "next/link";

const title = "Still Running Your Business on Excel and WhatsApp? Start With One Custom App";
const description = "Replace disconnected spreadsheets and WhatsApp workflows with a custom business app. Learn how to start small with ERP, CRM, dashboards and integrations.";
const canonical = "https://www.avenra.org/blog/excel-whatsapp-custom-app";

export const metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    type: "article",
    siteName: "Avenra",
  },
};

const paragraphStyle = { marginTop: 16, color: "var(--ink-soft)", fontSize: "1.05rem" };
const headingStyle = { marginTop: 36, fontSize: "clamp(1.45rem, 2.5vw, 2rem)" };

export default function ExcelWhatsAppArticle() {
  return (
    <section className="container page-hero-pad">
      <article style={{ maxWidth: 780, margin: "0 auto", paddingBottom: 48 }}>
        <Link href="/services" style={{ color: "var(--indigo)", fontWeight: 600 }}>
          ← Custom software services
        </Link>
        <header style={{ marginTop: 28, marginBottom: 32 }}>
          <p className="eyebrow">Avenra insights · Business software</p>
          <h1 style={{ marginTop: 16, fontSize: "clamp(2rem, 4.4vw, 3.4rem)" }}>{title}</h1>
          <p className="small-caption" style={{ marginTop: 16 }}>Avenra · Custom software for Tamil Nadu and beyond</p>
        </header>
        <p style={paragraphStyle}>Your business may have outgrown the spreadsheet that once made everything easier. Orders arrive on WhatsApp, inventory lives in Excel, payments are tracked separately, and someone has to reconcile everything at the end of the day. The problem is not that your team works slowly. The systems they use were never designed to work together.</p>
        <p style={paragraphStyle}>At Avenra, we build custom business software around the way your team actually works, from the first customer enquiry to the final payment. You do not have to replace everything at once.</p>

        <h2 style={headingStyle}>Start with the workflow that costs you time</h2>
        <p style={paragraphStyle}>Imagine a manufacturing business receives an enquiry. A salesperson creates a quotation, a customer approves it, the purchase order arrives, accounts records an advance, and operations starts a work order. If each step lives in a different file or chat, the next person has to ask what happened before they can move forward.</p>
        <p style={paragraphStyle}>A small custom application can keep these stages connected: the quotation, purchase order, payment status and work order all appear against the same record. Sales knows what to follow up, accounts knows what is pending, and operations knows which orders are ready to release. This is an example of the kind of workflow we can build; the exact process would be tailored to your business.</p>
        <div className="card" style={{ marginTop: 24, padding: 24 }}>
          <p className="eyebrow">Example workflow</p>
          <p style={{ marginTop: 12, fontWeight: 600, lineHeight: 1.8 }}>
            Enquiry → Quotation → Purchase order → Advance payment → Work order
          </p>
        </div>

        <h2 style={headingStyle}>What Avenra can build</h2>
        <ul style={{ listStyle: "disc", paddingLeft: 24, ...paragraphStyle }}>
          <li style={{ marginBottom: 12 }}><strong>ERP and operations software:</strong> inventory, purchase orders, stock transfers, manufacturing workflows, attendance, approvals and reporting.</li>
          <li style={{ marginBottom: 12 }}><strong>CRM and customer portals:</strong> enquiries, follow-ups, quotations, customer records, payment status and self-service tools.</li>
          <li style={{ marginBottom: 12 }}><strong>Web and mobile applications:</strong> responsive websites, dashboards, e-commerce storefronts, mobile-first progressive web apps and custom admin panels.</li>
          <li style={{ marginBottom: 12 }}><strong>Integrations and automation:</strong> connect existing APIs, payment gateways, WhatsApp notifications and internal business systems.</li>
          <li><strong>AI assistants:</strong> searchable company knowledge bases, document-based question answering and workflow tools, designed around a defined business use case.</li>
        </ul>

        <h2 style={headingStyle}>Built from real engineering experience</h2>
        <p style={paragraphStyle}>Avenra is the studio behind SchoolIQ, our school management platform. Its deployed interactive demo combines attendance, fees, transport, parent notifications, an administration dashboard and an AI assistant that retrieves information from curriculum material. It illustrates our approach: one connected system, different interfaces for different users, and a backend that supports the work behind each screen.{" "}<Link href="/product" style={{ color: "var(--indigo)", textDecoration: "underline" }}>Explore SchoolIQ.</Link></p>
        <p style={paragraphStyle}>Our engineering experience also spans manufacturing ERP, commerce applications, payment integrations, and live deployment. You can see examples of our founder&apos;s work at{" "}<a href="https://portfolio.avenra.org" style={{ color: "var(--indigo)", textDecoration: "underline" }}>portfolio.avenra.org</a>.</p>

        <h2 style={headingStyle}>Start small, with a clear result</h2>
        <p style={paragraphStyle}>You do not need a full ERP implementation to begin. Start with one clearly defined task: generate quotations, track pending payments, convert a spreadsheet into an admin dashboard, or connect inventory and order status. We can discuss a scoped first milestone, the data it needs, and what a successful result would look like before agreeing on the build.</p>

        <h2 style={headingStyle}>Tell us about your business</h2>
        <p style={paragraphStyle}>If you run a business in Coimbatore, Tiruppur, Erode, elsewhere in India, or abroad, tell us which task your team keeps repeating manually. A short conversation about your current process is enough to establish whether custom software is a good fit.</p>
        <div className="cta-band bg-navy" style={{ marginTop: 32, padding: "clamp(24px, 5vw, 48px)" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>Let&apos;s discuss your first workflow.</h2>
          <p className="lede" style={{ marginTop: 12 }}>Custom software built around your business.</p>
          <div className="cta-actions" style={{ marginTop: 24 }}>
            <Link href="/contact" className="btn btn-primary">Discuss your project</Link>
            <a href="mailto:founders@avenra.org" className="btn btn-ghost" style={{ whiteSpace: "normal" }}>Email Avenra</a>
          </div>
        </div>
      </article>
    </section>
  );
}
