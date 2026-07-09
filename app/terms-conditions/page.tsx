import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & Conditions — Sareef Miya" };

export default function TermsConditionsPage() {
  return (
    <div className="container-1200 max-w-2xl pb-16 pt-[140px] md:pb-24">
      <h1 className="text-display mb-6">Terms &amp; Conditions</h1>
      <p className="text-body-14 mb-8 text-body">
        <em>Last updated: edit this date when you publish.</em>
      </p>
      <div className="text-body-16 flex flex-col gap-6 text-body">
        <p>
          This is a placeholder terms page for sareef.com. Replace this text
          with the terms that govern use of this website — for example, that
          all project images shown belong to their respective clients and are
          displayed here for portfolio purposes only, and that inquiries
          submitted through the contact form do not constitute a binding
          agreement until confirmed separately.
        </p>
        <h2 className="text-h4 text-ink">Intellectual property</h2>
        <p>
          All design work, photography, and branding shown in the Work
          section remains the property of Sareef Miya and/or the respective
          clients, and may not be reproduced without permission.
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
