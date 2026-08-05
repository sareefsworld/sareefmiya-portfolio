import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "https://sareefmiya.com/terms-conditions" },
};

export default function TermsConditionsPage() {
  return (
    <div className="container-1200 max-w-2xl pb-16 pt-[140px] md:pb-24">
      <h1 className="text-display mb-6">Terms &amp; Conditions</h1>
      <p className="text-body-14 mb-8 text-body">
        <em>Last updated: August 4, 2026.</em>
      </p>
      <div className="text-body-16 flex flex-col gap-6 text-body">
        <p>
          By using this website (sareefmiya-portfolio.vercel.app), you agree
          to the terms below. If you don&apos;t agree, please don&apos;t use
          the site.
        </p>
        <h2 className="text-h4 text-ink">Intellectual property</h2>
        <p>
          All design work, photography, video, and branding shown in the Work
          section remains the property of Sareef Miya and/or the respective
          clients, and may not be reproduced without permission.
        </p>
        <h2 className="text-h4 text-ink">Third-party sites</h2>
        <p>
          Links to client websites and social platforms are provided for
          reference. Sareef Miya isn&apos;t responsible for the content or
          practices of those external sites.
        </p>
        <h2 className="text-h4 text-ink">Contact inquiries</h2>
        <p>
          Submitting the contact form is an inquiry only — it doesn&apos;t
          create a binding agreement. Project terms, pricing, and scope are
          confirmed separately before any work begins.
        </p>
        <h2 className="text-h4 text-ink">Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href="mailto:Sareefmiya1717@gmail.com" className="text-ink underline">
            Sareefmiya1717@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
