import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "https://sareefmiya.com/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container-1200 max-w-2xl pb-16 pt-[140px] md:pb-24">
      <h1 className="text-display mb-6">Privacy Policy</h1>
      <p className="text-body-14 mb-8 text-body">
        <em>Last updated: August 4, 2026.</em>
      </p>
      <div className="text-body-16 flex flex-col gap-6 text-body">
        <p>
          This policy explains what information sareefmiya-portfolio.vercel.app
          (&quot;this site&quot;) collects and how it&apos;s used. This site
          doesn&apos;t use cookies, analytics, or tracking of any kind — the
          only data it handles is what you choose to submit through the
          contact form.
        </p>
        <h2 className="text-h4 text-ink">Contact form data</h2>
        <p>
          Submitting the contact form sends your name, email address, and
          message to Web3Forms, a third-party form delivery service, which
          forwards it directly to Sareef&apos;s inbox. This site does not
          store form submissions in its own database. Your information is
          used solely to respond to your inquiry — it is never sold, shared,
          or used for marketing.
        </p>
        <h2 className="text-h4 text-ink">Third-party links</h2>
        <p>
          This site links out to third-party platforms (Instagram, LinkedIn,
          WhatsApp, YouTube, and client websites shown in the Work section).
          Those platforms have their own privacy policies, which this policy
          doesn&apos;t cover.
        </p>
        <h2 className="text-h4 text-ink">Contact</h2>
        <p>
          Questions about this policy can be sent to{" "}
          <a href="mailto:Sareefmiya1717@gmail.com" className="text-ink underline">
            Sareefmiya1717@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
