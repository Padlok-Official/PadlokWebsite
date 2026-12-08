import type { Metadata } from "next";
import { pageSocialMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/lib/constants";

const TITLE = "Fees";
const DESCRIPTION =
  "How fees work on Padlok. Any fee is shown before you confirm a transaction.";
const PATH = "/fees";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...pageSocialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

export default function FeesPage() {
  return (
    <article className="legal-page">
      <h1>Fees</h1>

      <p>
        We want you to know what a transaction costs before you commit.
      </p>

      <h2>Padlok service fee</h2>
      <p>
        A Padlok service fee may apply to escrow transactions. If a fee
        applies, it is shown before you confirm.
      </p>

      <h2>Payment charges</h2>
      <p>
        Deposits and withdrawals are processed by Moolre. Moolre may charge
        fees for these, set by Moolre, and they can vary by payment method.
        Any charges are shown before you confirm.
      </p>

      <h2>Before you confirm</h2>
      <p>
        You&rsquo;ll see the fees for a transaction before you confirm it.
      </p>

      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Support
        is available 24/7.
      </p>
    </article>
  );
}
