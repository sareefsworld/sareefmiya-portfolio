import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy — Sareef Miya" };

export default function PrivacyPolicyPage() {
  return (
    <div className="container-1200 max-w-2xl pb-16 pt-[140px] md:pb-24">
      <h1 className="text-display mb-6">Privacy Policy</h1>
      <p className="text-body-14 mb-8 text-body">
        <em>Last updated: edit this date when you publish.</em>
      </p>
      <div className="text-body-16 flex flex-col gap-6 text-body">
        <p>
          This is a placeholder privacy policy for sareef.com. Replace this
          text with your own policy describing what information is collected
          through the contact form on this site (name, email address, and
          message content), how it is used (solely to respond to your
          inquiry), and that it is never sold or shared with third parties.
        </p>
        <h2 className="text-h4 text-ink">Contact form data</h2>
        <p>
          Submitting the contact form opens your device&apos;s email app with
          a pre-filled message addressed to Sareefmiya1717@gmail.com. No form
          data is stored on this website or any server — it is sent directly
          through your own email provider.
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
