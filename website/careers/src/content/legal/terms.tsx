import Link from "next/link";

import type { LegalSection } from "@/components/legal-page";
import { LEGAL, META } from "@/lib/site";

export const termsSections: LegalSection[] = [
  {
    id: "acceptance",
    number: "01",
    title: "Acceptance of these terms",
    body: (
      <>
        <p>
          These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your use of
          the SAMONA Careers website at{" "}
          <a href="https://careers.samona.in">careers.samona.in</a>, including
          job listings, application forms, payments, and communications related
          to internships (together, the &ldquo;Careers Site&rdquo;).
        </p>
        <p>
          The Careers Site is operated by {LEGAL.name}, a{" "}
          {LEGAL.structure.toLowerCase()} registered in India under Udyam
          registration number {LEGAL.udyamNumber}. In these Terms,
          &ldquo;SAMONA&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, and
          &ldquo;our&rdquo; refer to {LEGAL.name}.
        </p>
        <p>
          By using the Careers Site, submitting an application, or paying an
          application fee, you agree to these Terms and to our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> and{" "}
          <Link href="/refund-policy">Refund Policy</Link>. If you do not agree, do not
          use the Careers Site or submit an application.
        </p>
      </>
    ),
  },
  {
    id: "eligibility",
    number: "02",
    title: "Eligibility and your information",
    body: (
      <>
        <p>
          You may use the Careers Site only if you have the legal capacity to
          enter into a binding agreement in India. If you are under 18, you must
          have the consent and involvement of a parent or legal guardian before
          applying or making a payment.
        </p>
        <p>When you apply, you must:</p>
        <ul>
          <li>provide accurate, current, and complete information;</li>
          <li>use an email address and phone number that belong to you or that you are authorised to use;</li>
          <li>submit your own resume and work, and not impersonate another person; and</li>
          <li>keep your application details up to date if they change during the process.</li>
        </ul>
        <p>
          You are responsible for the information you submit. We may reject or
          close an application if we reasonably believe it is false, misleading,
          incomplete, duplicated, or submitted without authorisation.
        </p>
      </>
    ),
  },
  {
    id: "roles",
    number: "03",
    title: "Internship listings",
    body: (
      <>
        <p>
          The Careers Site lists internship opportunities with SAMONA. Listings
          describe the role, department, location, work mode, and expected
          responsibilities at the time of publication. They are information, not
          a contract or an offer of engagement.
        </p>
        <p>
          We may change, pause, or withdraw a listing, change the number of
          openings, or close applications at any time. We try to keep listings
          accurate, but a role may be filled or changed before a listing is
          updated. If we withdraw a role before reviewing your application, we
          will handle the application fee under our{" "}
          <Link href="/refund-policy">Refund Policy</Link>.
        </p>
        <p>
          Any internship offer is subject to a separate written offer, eligibility
          checks, and the terms that apply to the engagement. Nothing on the
          Careers Site guarantees an interview, internship, compensation, or
          employment.
        </p>
      </>
    ),
  },
  {
    id: "applications",
    number: "04",
    title: "Submitting an application",
    body: (
      <>
        <p>
          To apply, complete the application form, upload a PDF resume, and pay
          the application fee shown at checkout. We save your application details
          and resume before checkout, and treat the application as submitted only
          after we verify the Razorpay payment signature and confirm that the
          captured amount matches the fee for the role you selected.
        </p>
        <p>
          We may accept only one application per person and role. If you apply
          again with the same email address for the same role, our systems may
          reject the duplicate before payment or flag it afterwards. Submitting
          more than one application does not improve your chances and may cause
          the extra application to be disregarded.
        </p>
        <p>
          You are responsible for checking that your resume is readable and that
          your contact details are correct. We are not responsible for an
          application we cannot read or a message we cannot deliver because of
          information you provided.
        </p>
      </>
    ),
  },
  {
    id: "fees",
    number: "05",
    title: "Application fees and payments",
    body: (
      <>
        <p>
          Some roles require an application fee. The current fee for a role is
          shown on its listing and at checkout before you pay. Fees are charged in
          Indian Rupees through Razorpay.
        </p>
        <ul>
          <li>The fee is a charge for receiving and processing your application.</li>
          <li>The fee is not a deposit and does not guarantee a review outcome, interview, internship, or employment.</li>
          <li>You must use a payment method you are authorised to use.</li>
          <li>We do not store your full card details, UPI PIN, or bank credentials.</li>
          <li>
            Refunds are available only in the circumstances described in our{" "}
            <Link href="/refund-policy">Refund Policy</Link>.
          </li>
        </ul>
        <p>
          If a payment is reversed, disputed, or found to be fraudulent, we may
          suspend the related application and co-operate with Razorpay, the bank,
          or the relevant authorities.
        </p>
      </>
    ),
  },
  {
    id: "review",
    number: "06",
    title: "Review and selection",
    body: (
      <>
        <p>
          We review applications in our discretion. We may ask for additional
          information, invite you to an interview or assessment, or decide not to
          proceed. We are not obliged to give reasons for a decision, except where
          the law requires it.
        </p>
        <p>
          We aim to respond to complete applications when there is a fit, but we
          cannot promise a response to every application or a particular
          timeline. A role may remain open while we review applications, and we
          may stop accepting new applications at any time.
        </p>
        <p>
          If you are selected, any internship will be governed by a separate
          written offer and applicable SAMONA policies. These Terms do not create
          an employment relationship, a promise of compensation, or a promise of
          continued engagement.
        </p>
      </>
    ),
  },
  {
    id: "your-content",
    number: "07",
    title: "Your resume and other content",
    body: (
      <>
        <p>
          You keep ownership of your resume, cover letter, portfolio, and other
          content you submit. By submitting them, you give SAMONA a limited,
          non-exclusive, royalty-free licence to store, read, copy, and share them
          internally for the purpose of reviewing your application and managing
          the recruitment process.
        </p>
        <p>
          You confirm that you have the right to submit the content and that it
          does not infringe anyone else&rsquo;s rights or contain material you are
          not allowed to share. Please do not send trade secrets, confidential
          information belonging to a current or former employer, or sensitive
          information that is not needed for an internship application.
        </p>
        <p>
          We handle resumes and application details as described in our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    number: "08",
    title: "Acceptable use",
    body: (
      <>
        <p>You must not use the Careers Site to:</p>
        <ul>
          <li>submit false, fraudulent, or impersonating information;</li>
          <li>upload malware, a corrupted file, or a file that is not a genuine PDF resume;</li>
          <li>attempt to access another applicant&rsquo;s information or our internal systems;</li>
          <li>scrape, copy, or harvest listings or personal information without permission;</li>
          <li>interfere with the site, its security, or its payment flow; or</li>
          <li>break any applicable law or the rights of another person.</li>
        </ul>
        <p>
          We may suspend, reject, or remove an application, and restrict access to
          the Careers Site, if we reasonably believe these rules have been
          broken.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    number: "09",
    title: "Our intellectual property",
    body: (
      <>
        <p>
          The Careers Site, including its text, design, graphics, logos, and
          software, is owned by or licensed to SAMONA and is protected by
          applicable intellectual property laws. You may view and use the Careers
          Site for the purpose of learning about and applying for a role.
        </p>
        <p>
          You may not copy, reproduce, modify, distribute, sell, or create
          derivative works from the Careers Site or its content without our prior
          written permission, except where the law allows it.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    number: "10",
    title: "Third-party services and links",
    body: (
      <>
        <p>
          The Careers Site uses third-party services for hosting, storage,
          database, and payments. Razorpay processes application payments under
          its own terms and privacy policy. Your use of Razorpay checkout is also
          subject to Razorpay&rsquo;s terms.
        </p>
        <p>
          The Careers Site may link to third-party websites or services, such as
          samona.in or social media. We do not control those services and are not
          responsible for their content, availability, or practices. A link does
          not mean we endorse the third party.
        </p>
      </>
    ),
  },
  {
    id: "disclaimers",
    number: "11",
    title: "Disclaimers",
    body: (
      <>
        <p>
          We work to keep the Careers Site accurate and available, but it is
          provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis
          to the extent permitted by law. We do not promise that the site will
          always be uninterrupted, error-free, or free of harmful components, or
          that every listing will remain current.
        </p>
        <p>
          Nothing in these Terms excludes or limits any liability that cannot be
          excluded or limited under applicable law, including your rights under
          consumer protection law.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    number: "12",
    title: "Limitation of liability",
    body: (
      <>
        <p>
          To the maximum extent permitted by law, SAMONA will not be liable for
          indirect, incidental, special, consequential, or punitive loss arising
          out of or relating to your use of the Careers Site, including loss of
          opportunity, loss of data, or loss of profits.
        </p>
        <p>
          To the maximum extent permitted by law, our total liability for a claim
          relating to an application will not exceed the application fee you paid
          for that application. This limitation does not apply where the law does
          not allow it, including liability for fraud or wilful misconduct.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    number: "13",
    title: "Indemnity",
    body: (
      <>
        <p>
          To the extent permitted by law, you agree to indemnify and hold SAMONA
          harmless from claims, losses, and reasonable costs arising from your
          breach of these Terms, your misuse of the Careers Site, or content you
          submit that infringes another person&rsquo;s rights. This does not
          require you to indemnify us for our own negligence or wilful misconduct.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    number: "14",
    title: "Privacy and communications",
    body: (
      <>
        <p>
          Our <Link href="/privacy-policy">Privacy Policy</Link> explains what personal
          information we collect, how we use it, who we share it with, and the
          choices you have. By applying, you agree that we may contact you about
          your application using the email address or phone number you provide.
        </p>
        <p>
          Application-related messages are not marketing messages. We do not add
          applicants to a marketing list without a separate choice to opt in.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    number: "15",
    title: "Changes to these Terms",
    body: (
      <>
        <p>
          We may update these Terms from time to time. The &ldquo;Last
          updated&rdquo; date at the top of this page shows when the current
          version took effect. Changes apply to your use of the Careers Site after
          they are published. If a change materially affects an application you
          have already submitted, we will take reasonable steps to let you know.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    number: "16",
    title: "Governing law and jurisdiction",
    body: (
      <>
        <p>
          These Terms are governed by the laws of India. Subject to any
          applicable consumer protection rights, the courts at{" "}
          {LEGAL.jurisdiction} will have exclusive jurisdiction over disputes
          arising out of or relating to these Terms or the Careers Site.
        </p>
        <p>
          Before starting formal proceedings, please contact us at{" "}
          <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> so we can try to
          resolve the issue directly.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    number: "17",
    title: "Contact",
    body: (
      <>
        <p>For questions about these Terms or the Careers Site:</p>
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
          <li>
            <strong>Phone:</strong>{" "}
            <a href={META.phoneHref}>{META.phone}</a>
          </li>
        </ul>
      </>
    ),
  },
];
