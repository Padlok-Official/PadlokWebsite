import type { Metadata } from "next";
import Link from "next/link";
import { pageSocialMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/lib/constants";

const TITLE = "Contact & Support";
const DESCRIPTION =
  "Get help with your Padlok account, transactions or a dispute. Support is available 24/7.";
const PATH = "/contact";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...pageSocialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

export default function ContactPage() {
  return (
    <article className="legal-page">
      <h1>Contact &amp; Support</h1>

      <p>
        We&rsquo;re here to help with your account, your transactions and any
        dispute. Support is available 24/7.
      </p>

      <h2>Email us</h2>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
      <p>
        Please include the email address or phone number on your account and
        your transaction reference, so we can help you faster.
      </p>

      <h2>Stay safe</h2>
      <p>
        Padlok will never ask you for your PIN, password or two-factor codes.
        Do not share them with anyone.
      </p>

      <h2>Report a problem with a deal</h2>
      <p>
        If an item isn&rsquo;t delivered as agreed, raise a dispute from the
        transaction in the app. You can also email us. While a dispute is
        being reviewed, the funds stay frozen.
      </p>

      <h2>Complaints</h2>
      <p>
        If you&rsquo;re not happy with how we handled something, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{" "}
        with the
        subject &lsquo;Complaint&rsquo;. We&rsquo;ll review it and get back to
        you.
      </p>

      <h2>Privacy requests</h2>
      <p>
        You can delete your account in the Padlok app. To access, correct or
        export your data, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. See{" "}
        <Link href="/user-privacy-choices">Your Privacy Choices</Link> for
        details.
      </p>

      <h2>About Padlok</h2>
      <p>Padlok is provided by PADLOCK TECHNOLOGIES LTD.</p>
    </article>
  );
}
