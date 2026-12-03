import type { LegalSection } from "@/components/legal-page";
import { LEGAL, META } from "@/lib/site";

export const privacySections: LegalSection[] = [
  {
    id: "scope",
    number: "01",
    title: "Who we are and what this policy covers",
    body: (
      <>
        <p>
          This Privacy Policy explains how {LEGAL.name}, a{" "}
          {LEGAL.structure.toLowerCase()} registered in India under Udyam
          registration number {LEGAL.udyamNumber}, handles personal information
          when you use the SAMONA Careers website at{" "}
          <a href="https://careers.samona.in">careers.samona.in</a>, browse open
          roles, submit an application, or pay an application fee.
        </p>
        <p>
          In this policy, &ldquo;SAMONA&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;, and &ldquo;our&rdquo; refer to {LEGAL.name}. The
          careers site is separate from the SAMONA customer and professional
          apps, which have their own privacy policy on{" "}
          <a href={META.companyUrl}>samona.in</a>.
        </p>
        <p>
          By submitting an application or otherwise using the careers site, you
          agree that we may collect and use your information as described here.
          If you do not agree, please do not submit an application.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    number: "02",
    title: "Information we collect",
    body: (
      <>
        <h3>Information you give us</h3>
        <ul>
          <li>
            <strong>Application details</strong> — your full name, email
            address, phone number, the role you are applying for, college or
            university, current year of study, skills, LinkedIn and portfolio
            links, and an optional cover letter.
          </li>
          <li>
            <strong>Resume</strong> — the PDF file you upload. It may contain
            additional personal information you choose to include, such as your
            education history, work experience, projects, and references.
          </li>
          <li>
            <strong>Communications</strong> — the contents of emails or other
            messages you send to {LEGAL.email}, including any attachments.
          </li>
        </ul>

        <h3>Payment information</h3>
        <p>
          Application fees are processed by Razorpay. We receive and store
          payment identifiers (such as the Razorpay order and payment IDs), the
          amount and currency, the payment status, and the time of payment. We
          do <strong>not</strong> receive or store your card number, UPI PIN,
          bank credentials, or other full payment credentials. Razorpay handles
          those details under its own privacy policy.
        </p>

        <h3>Technical information</h3>
        <p>
          Our hosting, database, and payment providers may automatically process
          limited technical information when you visit the site or submit an
          application, such as your IP address, browser and device type,
          requested pages, timestamps, and error logs. We use this information
          to operate the site securely, diagnose problems, and prevent abuse.
        </p>
        <p>
          The careers site does not use advertising cookies, behavioural
          tracking, or third-party analytics. The Razorpay checkout window may
          use cookies or local storage for payment security and fraud
          prevention; that use is controlled by Razorpay.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    number: "03",
    title: "How we use your information",
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>receive, store, and review your application for the role you selected;</li>
          <li>
            check for duplicate applications and reconcile payments, refunds, and
            payment disputes;
          </li>
          <li>
            contact you about your application, the selection process, or a
            role-related question;
          </li>
          <li>
            keep internal recruitment records and measure whether our hiring
            process is working fairly and reliably;
          </li>
          <li>
            protect the careers site, our applicants, and SAMONA against fraud,
            misuse, and security incidents; and
          </li>
          <li>comply with applicable legal, tax, accounting, and regulatory obligations.</li>
        </ul>
        <p>
          We do not sell your personal information. We do not use your resume or
          application to advertise to you, and we do not add you to a marketing
          list because you applied.
        </p>
      </>
    ),
  },
  {
    id: "lawful-basis",
    number: "04",
    title: "Our basis for processing",
    body: (
      <>
        <p>
          We process application information on the basis of the consent you
          give when you submit the form, and to take the steps you request
          before entering into an employment or internship relationship. We
          process payment and transaction records to provide the application
          service and to meet legal and accounting requirements.
        </p>
        <p>
          You may withdraw your consent at any time by emailing{" "}
          <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>. Withdrawal does
          not affect processing that already happened, and we may still need to
          keep limited records where the law requires it. If you withdraw
          consent before we have finished reviewing your application, we may not
          be able to continue considering it.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    number: "05",
    title: "When we share information",
    body: (
      <>
        <p>
          We share personal information only where it is necessary for the
          purposes described in this policy:
        </p>
        <ul>
          <li>
            <strong>Supabase</strong> — provides our database, file storage, and
            server functions. Applications and resumes are stored in Supabase
            infrastructure under access controls.
          </li>
          <li>
            <strong>Razorpay</strong> — processes application payments and
            related fraud checks. Razorpay receives the information needed to
            process your payment, including your name, email, phone number, and
            the amount.
          </li>
          <li>
            <strong>Hosting and infrastructure providers</strong> — serve the
            careers site and may process technical logs and request data.
          </li>
          <li>
            <strong>Email and communication providers</strong> — deliver
            messages you send to us or that we send about your application.
          </li>
          <li>
            <strong>Professional advisers and authorities</strong> — where
            necessary for legal advice, accounting, tax, audit, or to comply with
            a lawful request or court order.
          </li>
          <li>
            <strong>A successor organisation</strong> — if SAMONA is reorganised,
            merged, or transferred, information may be shared as part of that
            transaction, subject to equivalent protections.
          </li>
        </ul>
        <p>
          We require service providers to handle personal information only for
          the services they provide to us and to apply appropriate safeguards.
          Some providers may process information outside India; where that
          happens, we take the steps required by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    number: "06",
    title: "How long we keep information",
    body: (
      <>
        <p>
          We keep applications for up to <strong>12 months</strong> from the date
          you submit them, so that we can review them for the role you applied
          for and consider you for a similar opening if one arises. If you are
          selected and join SAMONA, relevant information may be transferred to
          your personnel record and kept for the duration of your engagement.
        </p>
        <p>
          Payment and transaction records may be kept for longer where tax,
          accounting, fraud-prevention, or other laws require it. Resumes are
          stored in a private storage bucket and are not publicly accessible.
          When information is no longer needed, we delete it or remove the
          details that identify you, subject to our legal obligations.
        </p>
      </>
    ),
  },
  {
    id: "security",
    number: "07",
    title: "How we protect information",
    body: (
      <>
        <p>
          We use technical and organisational safeguards designed to protect
          your information, including HTTPS, restricted access to application
          records, private resume storage, server-side payment secrets, and
          verification of Razorpay payment signatures before an application is
          marked as paid.
        </p>
        <p>
          No method of transmission or storage is completely secure. If we
          become aware of a personal data breach that affects you, we will take
          appropriate steps and notify you and the relevant authorities where
          required by law.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    number: "08",
    title: "Your rights and choices",
    body: (
      <>
        <p>Subject to applicable law, you may ask us to:</p>
        <ul>
          <li>confirm whether we hold personal information about you and give you access to it;</li>
          <li>correct information that is inaccurate, incomplete, or out of date;</li>
          <li>delete your information where we no longer need it and have no legal duty to keep it;</li>
          <li>withdraw your consent to processing; and</li>
          <li>nominate another person to exercise your rights in the event of death or incapacity.</li>
        </ul>
        <p>
          To make a request, email{" "}
          <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> with the subject
          &ldquo;Privacy request&rdquo; and the email address you used to apply.
          We may ask for reasonable information to verify your identity before
          acting. We aim to respond within 30 days. If we cannot fulfil a
          request, we will explain why, subject to any legal restrictions.
        </p>
      </>
    ),
  },
  {
    id: "children",
    number: "09",
    title: "Applicants under 18",
    body: (
      <>
        <p>
          The careers site is intended for people who have the legal capacity to
          apply for an internship in India. If you are under 18, please do not
          submit an application or payment without the consent and involvement of
          a parent or legal guardian. If we learn that we have collected
          personal information from a child without the required consent, we will
          take reasonable steps to delete it.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    number: "10",
    title: "Changes to this policy",
    body: (
      <>
        <p>
          We may update this policy as our hiring process, providers, or legal
          requirements change. The &ldquo;Last updated&rdquo; date at the top of
          this page shows when it was last revised. If a change materially
          affects how we use information you have already submitted, we will
          take reasonable steps to let you know.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    number: "11",
    title: "Contact and grievance officer",
    body: (
      <>
        <p>
          For questions, privacy requests, or complaints about how we handle
          your information, contact:
        </p>
        <ul>
          <li>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
          </li>
          <li>
            <strong>Grievance Officer:</strong> {LEGAL.grievanceOfficer}
          </li>
          <li>
            <strong>Postal address:</strong> {LEGAL.addressLines.join(", ")}
          </li>
        </ul>
        <p>
          If you are not satisfied with our response, you may contact the Data
          Protection Board of India or another competent authority under
          applicable law.
        </p>
      </>
    ),
  },
];
