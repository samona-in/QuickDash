import Link from "next/link";

import type { LegalSection } from "@/components/legal-page";
import { LEGAL } from "@/lib/site";

export const refundSections: LegalSection[] = [
  {
    id: "overview",
    number: "01",
    title: "Overview",
    body: (
      <>
        <p>
          This Refund Policy explains when the application fee paid on the SAMONA
          Careers website can be refunded. It applies to payments made through
          the careers site for internship applications.
        </p>
        <p>
          The fee shown on the role page and at checkout is the amount that
          applies to your application. The fee is a charge for receiving and
          processing your application. It is not a deposit, a booking amount, or
          a guarantee of an interview, internship, or employment.
        </p>
        <p>
          This policy works alongside our{" "}
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link> and{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>. Nothing in this policy
          limits any right you have under applicable consumer law.
        </p>
      </>
    ),
  },
  {
    id: "application-fee",
    number: "02",
    title: "The application fee",
    body: (
      <>
        <p>
          The application fee is displayed before you submit your application and
          is charged through Razorpay. We save your application details and resume
          before checkout, and treat the application as submitted only after we
          verify the payment signature and confirm that the captured amount
          matches the fee for the role you selected.
        </p>
        <p>
          If a payment is unsuccessful, declined, or cancelled, no application is
          submitted. If your bank or payment provider shows a temporary
          authorisation or hold, it should be released under that provider&rsquo;s
          normal timelines. We do not receive the funds unless the payment is
          captured.
        </p>
      </>
    ),
  },
  {
    id: "refundable",
    number: "03",
    title: "When we will refund the fee",
    body: (
      <>
        <p>We will refund the application fee, in full, if:</p>
        <ul>
          <li>
            a payment was captured but no application was recorded because of a
            technical error on our side, and we cannot complete the application
            after you contact us;
          </li>
          <li>
            you were charged more than once for the same application and the
            extra payment did not create a separate, usable application;
          </li>
          <li>
            you were charged for a role after it had already been withdrawn and
            we did not review your application; or
          </li>
          <li>applicable law requires a refund.</li>
        </ul>
        <p>
          If you believe a payment was unauthorised, contact us and your bank or
          card issuer immediately. We will co-operate with Razorpay and the
          relevant payment provider to investigate.
        </p>
      </>
    ),
  },
  {
    id: "non-refundable",
    number: "04",
    title: "When the fee is not refundable",
    body: (
      <>
        <p>
          Because the fee covers the cost of receiving and reviewing an
          application, it is generally <strong>non-refundable</strong> once your
          application has been successfully submitted. This includes situations
          where:
        </p>
        <ul>
          <li>you change your mind, withdraw your application, or decide not to proceed;</li>
          <li>you are not shortlisted, are rejected, or the role is filled;</li>
          <li>you realise you are not eligible for the role or do not meet its requirements;</li>
          <li>you provided inaccurate, incomplete, or misleading information;</li>
          <li>you cannot attend an interview, assessment, or internship start date;</li>
          <li>you apply for the wrong role and ask for a refund after submission; or</li>
          <li>there is a delay in the review process or a change to the role description.</li>
        </ul>
        <p>
          If you submitted an application for the wrong role, contact us before
          the application is reviewed. We may, at our discretion, help you move
          the application to another open role instead of refunding the fee.
        </p>
      </>
    ),
  },
  {
    id: "how-to-request",
    number: "05",
    title: "How to request a refund",
    body: (
      <>
        <p>
          Email{" "}
          <a href={`mailto:${LEGAL.email}?subject=Refund%20request`}>
            {LEGAL.email}
          </a>{" "}
          with the subject &ldquo;Refund request&rdquo; and include:
        </p>
        <ul>
          <li>your full name and the email address used to apply;</li>
          <li>the role you applied for;</li>
          <li>the Razorpay payment ID and order ID from your payment confirmation;</li>
          <li>the date and amount of the payment; and</li>
          <li>a short explanation of why you are requesting a refund.</li>
        </ul>
        <p>
          We may ask for additional information to verify the payment or the
          application. Please do not send full card numbers or UPI PINs. We will
          acknowledge your request and tell you if we need anything else.
        </p>
      </>
    ),
  },
  {
    id: "processing",
    number: "06",
    title: "How long refunds take",
    body: (
      <>
        <p>
          We aim to review refund requests within <strong>7 business days</strong>{" "}
          of receiving the information we need. If a refund is approved, we will
          initiate it through Razorpay to the original payment method.
        </p>
        <p>
          Razorpay and your bank or card issuer usually take{" "}
          <strong>5&ndash;10 business days</strong> to credit a refund. The exact
          time depends on your payment method and provider. We cannot refund to a
          different person, card, or bank account.
        </p>
        <p>
          If a refund is not approved, we will explain the reason based on this
          policy. If you disagree, you can reply to our decision and we will
          review it again.
        </p>
      </>
    ),
  },
  {
    id: "chargebacks",
    number: "07",
    title: "Chargebacks and payment disputes",
    body: (
      <>
        <p>
          If you raise a chargeback or payment dispute with your bank or card
          issuer, please tell us first at{" "}
          <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> so we can try to
          resolve it directly. We may share payment and application records with
          Razorpay, the bank, or the dispute processor to respond to a chargeback.
        </p>
        <p>
          A chargeback does not override this policy or create a right to a
          refund where none applies, but we will always comply with the lawful
          decision of the relevant payment provider or authority.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    number: "08",
    title: "Contact us",
    body: (
      <>
        <p>
          For any question about an application fee or this policy, contact:
        </p>
        <ul>
          <li>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
          </li>
          <li>
            <strong>Operator:</strong> {LEGAL.name}, {LEGAL.structure},{" "}
            {LEGAL.addressLines.join(", ")}
          </li>
          <li>
            <strong>Grievance Officer:</strong> {LEGAL.grievanceOfficer}
          </li>
        </ul>
      </>
    ),
  },
];
