import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

// Same format as src/lib/auth.ts hashPassword: "scrypt$<salt>$<hash>"
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

async function main() {
  console.log("Seeding database with updated proof-first case study PRD content...");

  // Ensure Admin User exists
  // Run as: ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='long-unique-password' npm run seed
  const adminEmail = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  if (!adminEmail || adminPassword.length < 12 || adminPassword === "admin123") {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters) before seeding.");
  }
  const passwordHash = hashPassword(adminPassword);

  // Remove the old public default admin account if it exists.
  if (adminEmail !== "admin@devstudio.com") {
    await prisma.user.deleteMany({ where: { email: "admin@devstudio.com" } });
  }

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash },
    create: {
      email: adminEmail,
      name: "Prasanth Dev",
      passwordHash,
      role: "ADMIN",
    },
  });
  console.log("Created Admin:", admin.email);

  // Project Seeding removed so only real projects created in Admin are displayed
  console.log("Admin user verified.");


  // Seed Site Settings
  const settings = [
    { key: "meta_title", value: "Website Design & Google Ads for Businesses in Chennai | Prasanth" },
    {
      key: "meta_description",
      value:
        "Fast, mobile-friendly business websites from ₹14,999, plus Google & Meta ads that bring enquiries. Fixed prices, pay on approval. Chennai-based, working across India.",
    },
  ];

  // Only fills in missing keys — never overwrites what you saved in Admin → Settings.
  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }
  console.log("Seeded Updated Site Settings");

  // Seed Privacy Policy Custom Page
  await prisma.page.upsert({
    where: { slug: "privacy-policy" },
    update: {},
    create: {
      id: "privacy-policy-default",
      title: "Privacy Policy",
      slug: "privacy-policy",
      metaTitle: "Privacy Policy | Prasanth Dev",
      metaDescription: "Privacy Policy for Prasanth – Web Developer. Learn how your data and inquiries are safeguarded.",
      isPublished: true,
      isSystem: true,
      displayOrder: 1,
      content: `### Privacy Policy
**Last updated: October 8, 2026**

This Privacy Policy explains how Prasanth – Web Developer ("I", "me", "my") collects, uses, and protects your information when you visit [https://prasanthportfolio-five.vercel.app](https://prasanthportfolio-five.vercel.app/) (the "Website") or contact me about web development services. By using this Website, you agree to this policy.

#### 1. Information I Collect
- **Information you give me:** When you fill in a contact or enquiry form, email me, call me, or message me, I may collect your name, email address, phone number, company name, and the details of your project or message.
- **Information collected automatically:** When you browse the Website, I and my service providers may automatically collect technical data such as your IP address, browser type, device type, operating system, pages visited, time spent on pages, referring website, and approximate location (city/country level).

#### 2. How I Use Your Information
- To reply to your enquiries and provide quotes or proposals
- To deliver web development, design, and related services you request
- To improve the Website, its content, and user experience
- To measure and improve my advertising and marketing performance
- To send project-related updates or follow-ups you have asked for
- To protect against spam, fraud, and misuse, and to meet legal obligations

*I do not sell your personal information.*

#### 3. Cookies and Similar Technologies
This Website uses cookies, pixels, and similar technologies to remember preferences, understand how visitors use the site, and measure advertising. You can control or delete cookies through your browser settings. Blocking some cookies may affect how parts of the Website work.

#### 4. Advertising, Analytics, and Third-Party Services
I use the following third-party services, which may collect data through cookies or tags:
- **Google Ads and Google Analytics** – to measure ad performance and site traffic, and to show relevant ads (including remarketing). Google, as a third-party vendor, uses cookies to serve ads based on your prior visits to this Website and other sites on the internet.
- **Meta (Facebook/Instagram) Pixel** – to measure conversions and show relevant ads on Meta platforms.
- **Vercel** – to host the Website and collect basic performance and traffic data.
- **Email, messaging, and form tools** – to receive and respond to your messages.

You can opt out of personalised advertising from Google at [Google Ads Settings](https://adssettings.google.com/) or at [www.aboutads.info](https://www.aboutads.info/), and install the [Google Analytics Opt-out Browser Add-on](https://tools.google.com/dlpage/gaoptout). You can manage Meta ad preferences in your Facebook/Instagram [Ad Preferences](https://www.facebook.com/adpreferences). To learn how Google uses data from sites that use its services, visit [Google's Privacy & Terms](https://policies.google.com/technologies/partner-sites).

#### 5. Sharing of Information
I share information only with trusted service providers who help me operate the Website and my business (hosting, analytics, advertising, email), when required by law, or to protect my rights. These providers may only use your data to perform services for me.

#### 6. Data Retention
I keep your personal information only as long as needed for the purposes in this policy, such as responding to your enquiry, completing a project, or meeting legal and accounting requirements. After that, it is deleted or anonymised.

#### 7. Data Security
I use reasonable technical and organisational measures to protect your information, such as HTTPS encryption and restricted access. However, no method of transmission over the internet is 100% secure, so I cannot guarantee absolute security.

#### 8. Your Rights
Under applicable laws, including India's Digital Personal Data Protection Act, 2023, you may have the right to access, correct, update, or request deletion of your personal data, and to withdraw your consent at any time. To exercise these rights, email me at [prasanthofficial08@gmail.com](mailto:prasanthofficial08@gmail.com).

#### 9. Children's Privacy
This Website is not directed at children under 18, and I do not knowingly collect personal information from them. If you believe a child has given me their data, contact me and I will delete it.

#### 10. External Links
The Website may link to other websites (for example, client projects, GitHub, or social profiles). I am not responsible for the privacy practices of those sites.

#### 11. Changes to This Policy
I may update this policy from time to time. The "Last updated" date at the top shows when it was last changed. Continued use of the Website means you accept the updated policy.

#### 12. Contact Me
If you have any questions about this Privacy Policy, contact:
- **Prasanth – Web Developer**
- **Location:** Chennai, Tamil Nadu, India`,
    },
  });
  console.log("Seeded Privacy Policy Page");

  // Seed Terms and Conditions Custom Page
  await prisma.page.upsert({
    where: { slug: "terms" },
    update: {},
    create: {
      id: "terms-conditions-default",
      title: "Terms and Conditions",
      slug: "terms",
      metaTitle: "Terms and Conditions | Prasanth Dev",
      metaDescription: "Terms and Conditions for web development services provided by Prasanth – Web Developer.",
      isPublished: true,
      isSystem: true,
      displayOrder: 2,
      content: `### Terms and Conditions
**Last updated: October 8, 2026**

These Terms and Conditions ("Terms") govern your use of [https://prasanthportfolio-five.vercel.app](https://prasanthportfolio-five.vercel.app/) (the "Website") and any web development, design, or related services provided by Prasanth – Web Developer ("I", "me", "my"). By using the Website or hiring me, you agree to these Terms. If you do not agree, please do not use the Website.

#### 1. Services
I provide freelance web development services, which may include custom web applications, business websites, management systems (such as rental or inventory management), landing pages, and related maintenance and support. The exact scope, features, timeline, and price for each project will be agreed in writing (a proposal, quotation, or email) before work begins.

#### 2. Website Use
You agree to use the Website only for lawful purposes. You must not:
- Attempt to hack, disrupt, or gain unauthorised access to the Website or its servers
- Send spam, malware, or false or misleading information through any form
- Copy, scrape, or reproduce the Website content or design without permission

#### 3. Quotes, Payments, and Fees
- Quotes are valid for the period stated in the quote (or 15 days if none is stated).
- Unless agreed otherwise, an advance payment is required before work starts, and the balance is due on the milestones or completion date stated in the agreement.
- Payments are non-refundable once work on a stage has started, except where stated in section 9.
- Late payments may pause the project, delay delivery, or lead to extra charges as agreed.
- Package prices shown on the Website include GST.
- Website packages include the domain and hosting for the first year. After that, and for anything outside the package (paid plugins, APIs, stock assets, SMS/email services), third-party costs are paid by the client unless agreed otherwise.

#### 4. Client Responsibilities
To deliver on time, you agree to provide content, images, logos, access credentials, feedback, and approvals promptly. Delays on your side may move the delivery timeline. You confirm that all material you provide is yours or you have the right to use it, and does not break any law or third-party rights.

#### 5. Revisions and Changes in Scope
Each project includes the number of revision rounds stated in the agreement. Requests beyond the agreed scope or revision limit are treated as change requests and may change the price and timeline. I will confirm any such change with you before starting it.

#### 6. Intellectual Property
- After full payment, you own the final custom deliverables made specifically for you (such as your site design and custom code), unless agreed otherwise in writing.
- Until full payment is received, all rights remain with me and you may not use the deliverables live.
- I keep ownership of my pre-existing tools, code libraries, templates, and general know-how, and you receive a licence to use them as part of your project.
- Third-party and open-source components stay under their own licences.
- Unless you ask me not to in writing, I may show the finished project in my portfolio and marketing, without revealing your confidential information.

#### 7. Confidentiality
I will keep your non-public business information, credentials, and data confidential and use it only for your project. This does not apply to information that is already public, or that I must disclose by law.

#### 8. Support, Maintenance, and Hosting
For website packages, bugs in my own work are fixed free for 6 months after launch, and small text/photo changes are free for 1 month after launch. New features, content updates, third-party service changes, and hosting management are separate, chargeable work.

#### 9. Cancellation and Refunds
Either party may end a project by written notice. If you cancel, you pay for all work completed and costs incurred up to the cancellation date. If I am unable to deliver the agreed work for reasons within my control, I will refund the part of the advance that relates to work not delivered.

#### 10. No Guarantee of Results
I build websites and applications to the agreed specification. I do not guarantee specific business results such as search rankings, traffic, leads, sales, or ad performance, as these depend on many factors outside my control.

#### 11. Disclaimer and Limitation of Liability
The Website is provided "as is" without warranties of any kind. To the fullest extent allowed by law, I am not liable for any indirect, incidental, or consequential loss (including loss of profit, data, or business) arising from use of the Website or my services. My total liability for any claim relating to a project is limited to the amount you paid me for that project.

#### 12. Third-Party Services and Links
The Website and projects may use or link to third-party services such as hosting, payment gateways, analytics, or APIs. I am not responsible for their availability, terms, or privacy practices.

#### 13. Privacy
How I collect and use your personal information is explained in my [Privacy Policy](/privacy-policy), which forms part of these Terms.

#### 14. Governing Law and Disputes
These Terms are governed by the laws of India. I will first try to resolve any dispute through discussion. If that fails, the courts at Chennai, Tamil Nadu, will have jurisdiction.

#### 15. Changes to These Terms
I may update these Terms from time to time. The "Last updated" date shows the latest version. Continued use of the Website after changes means you accept them. Terms agreed in a signed project agreement apply to that project even if this page changes.

#### 16. Contact
If you have any questions about these Terms, contact:
- **Prasanth – Web Developer**
- **Email:** [prasanthofficial08@gmail.com](mailto:prasanthofficial08@gmail.com)
- **Phone:** +91 98765 43210
- **Location:** Chennai, Tamil Nadu, India`,
    },
  });
  console.log("Seeded Terms and Conditions Page");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
