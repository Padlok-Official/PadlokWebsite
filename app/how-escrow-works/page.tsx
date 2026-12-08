import type { Metadata } from "next";
import { pageSocialMetadata } from "@/lib/metadata";

const TITLE = "How Escrow Works";
const DESCRIPTION =
  "How Padlok escrow works for buyers and sellers, from agreeing a deal to release of funds.";
const PATH = "/how-escrow-works";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...pageSocialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

export default function HowEscrowWorksPage() {
  return (
    <article className="legal-page">
      <h1>How Escrow Works</h1>

      <p>
        Escrow means a payment is held safely until both sides have done what
        they agreed. It works the same way for buyers and sellers.
      </p>

      <h2>Step by step</h2>
      <ol style={{ paddingLeft: "1.25rem" }}>
        <li>
          <strong>Agree on the deal.</strong> The buyer and seller agree on
          the item and the price in the app.
        </li>
        <li>
          <strong>Fund escrow.</strong> The buyer funds the deal through
          Padlok using Moolre. The payment is held in escrow and is not sent
          to the seller yet.
        </li>
        <li>
          <strong>Deliver.</strong> The seller delivers the item. Both sides
          can follow delivery milestones in the app.
        </li>
        <li>
          <strong>Confirm.</strong> The buyer checks the item and confirms it
          arrived as agreed.
        </li>
        <li>
          <strong>Release.</strong> Funds are released to the seller after
          confirmation and applicable security checks.
        </li>
      </ol>

      <h2>If something goes wrong</h2>
      <p>
        If an item isn&rsquo;t delivered or isn&rsquo;t as agreed, either side
        can raise a dispute. While a dispute is being reviewed, the funds stay
        frozen. We may ask both sides for evidence. Depending on the outcome,
        the funds are released to the seller or refunded to the buyer.
      </p>

      <h2>Verification</h2>
      <p>
        To use escrow, you verify your identity in the app. Some limits depend
        on your verification level.
      </p>

      <h2>Before you confirm</h2>
      <ul>
        <li>Only confirm once you have the item and have checked it.</li>
        <li>
          Once funds are released to the seller, the buyer cannot recall them.
        </li>
        <li>Keep your deal and your messages inside Padlok.</li>
        <li>
          Padlok will never ask for your PIN, password or two-factor codes.
        </li>
      </ul>

      <h2>Good to know</h2>
      <p>
        Escrow reduces the risk of scams but doesn&rsquo;t remove it, so always
        check the item and the other person before you confirm.
      </p>
    </article>
  );
}
