// Privacy Policy and Terms & Conditions. Plain data: each section = { heading, body: [paragraph | { list: [...] }] }.
// Written to match how this website actually works (contact form, reCAPTCHA, Sanity, Vercel, no online payments).
// Update `updated` whenever the text changes, and keep these in step if the site starts collecting anything new.
// The contact email is edited in Studio (Site Settings), so the text carries a placeholder; LegalPage swaps in the real address as a link.
export const EMAIL_TOKEN = "{{email}}";
const EMAIL = EMAIL_TOKEN;

export const privacyPolicy = {
  title: ["Privacy Policy."],
  intro: "How Sparsh Trust collects, uses and protects the personal information you share with us through this website.",
  updated: "8 December 2026",
  sections: [
    {
      heading: "Who we are.",
      body: [
        "This website is run by Sparsh Trust (“Sparsh”, “we”, “us”), a public charitable trust registered under the Bombay Public Trust Act. Sparsh decides how and why the personal information described in this policy is used.",
        `If you have any question about this policy or your information, write to us at ${EMAIL}.`,
      ],
    },
    {
      heading: "Information we collect.",
      body: [
        "We only collect what we need to respond to you and to run the website:",
        {
          list: [
            "Contact form: your name, email address, phone number, the purpose of your message (for example a donation inquiry, volunteering or a partnership) and the message itself.",
            "Spam protection: the contact form uses Google reCAPTCHA, which looks at technical information such as your IP address, browser and how you interact with the page, to tell people apart from automated spam.",
            "Website analytics: we use Vercel Web Analytics to count visits. It does not use cookies and does not identify you; it records anonymous, aggregated information such as the pages viewed, the referring site, the country, and the type of device and browser.",
            "Technical logs: like any website, our hosting provider automatically records basic technical information (such as IP address, date and time, and the page requested) to keep the site secure and working.",
          ],
        },
        "We do not ask for or store payment card or bank details on this website.",
      ],
    },
    {
      heading: "How we use your information.",
      body: [
        {
          list: [
            "To reply to your message and follow up on your inquiry, whether about donating, volunteering, partnering with us or anything else.",
            "To send you an email confirming that we have received your message.",
            "To guide you through making a donation and, where applicable, to issue receipts and keep the records the law requires.",
            "To protect the website and the contact form from spam and misuse.",
            "To understand, in aggregate, how the website is used so that we can improve it.",
          ],
        },
        "We use your information only for these purposes. We do not sell or rent it, and we do not send you marketing emails unless you have asked us to.",
      ],
    },
    {
      heading: "Legal basis.",
      body: [
        "We process the personal information you give us through the contact form on the basis of your consent, which you give by submitting the form, and for the legitimate uses permitted under the Digital Personal Data Protection Act, 2023, such as keeping records required by law. You can withdraw your consent at any time (see “Your rights” below).",
      ],
    },
    {
      heading: "Cookies.",
      body: [
        "Sparsh does not use advertising or tracking cookies, and our analytics work without cookies. Google reCAPTCHA, used on the contact form, may set its own cookies to do its job; this is governed by Google’s Privacy Policy and Terms of Service.",
      ],
    },
    {
      heading: "Who we share it with.",
      body: [
        "We share your information only with the service providers that help us run this website, and only so far as they need it to do so:",
        {
          list: [
            "Vercel: hosts the website and provides the anonymous visit statistics.",
            "Sanity: the content system where the website’s content and contact form messages are stored.",
            "Our email service provider: delivers the message to our team and your confirmation email.",
            "Google: provides reCAPTCHA spam protection.",
          ],
        },
        "Some of these providers may store or process information on servers outside India. They are bound by their own security and privacy commitments. We may also disclose information where the law requires us to, for example to a government or tax authority.",
      ],
    },
    {
      heading: "How long we keep it.",
      body: [
        "We keep contact form messages for as long as we need them to respond to you and follow up on your inquiry. Where your message leads to a donation or partnership, we keep the related records for as long as the law requires (for example, for tax purposes). After that, we delete your information or make it anonymous.",
      ],
    },
    {
      heading: "Your rights.",
      body: [
        "Under the Digital Personal Data Protection Act, 2023, you have the right to:",
        {
          list: [
            "ask for a summary of the personal information we hold about you and how we use it;",
            "ask us to correct, complete or update it;",
            "ask us to erase it, unless we have to keep it by law;",
            "withdraw your consent at any time (this does not affect anything we did before you withdrew it);",
            "have a grievance about how we handle your information addressed; and",
            "nominate another person to exercise these rights on your behalf in the event of death or incapacity.",
          ],
        },
        `To use any of these rights, email ${EMAIL}. We will reply as soon as we can. If you are not satisfied with our response, you may approach the Data Protection Board of India.`,
      ],
    },
    {
      heading: "Children.",
      body: [
        "This website is not meant for use by children, and we do not knowingly collect personal information from anyone under 18. If you believe a child has sent us their information, please contact us and we will delete it.",
        "Our initiatives work with children, and photographs from them appear on this website. If you would like a photograph of yourself or your child reviewed or removed, please write to us and we will look into it promptly.",
      ],
    },
    {
      heading: "Keeping your information safe.",
      body: [
        "The website is served over an encrypted (HTTPS) connection, and access to contact form messages is limited to the Sparsh team members who need it. No system is completely secure, but we take reasonable steps to protect your information from loss, misuse and unauthorised access.",
      ],
    },
    {
      heading: "Changes to this policy.",
      body: [
        "We may update this policy from time to time, for example if the website changes. The latest version will always be on this page, with the date it was last updated at the top.",
      ],
    },
    {
      heading: "Contact and grievances.",
      body: [`For questions, requests or complaints about your personal information, email ${EMAIL} or use the contact form on this website.`],
    },
  ],
};

export const terms = {
  title: ["Terms & Conditions."],
  intro: "The terms that apply when you visit and use the Sparsh Trust website.",
  updated: "8 December 2026",
  sections: [
    {
      heading: "About these terms.",
      body: [
        "This website is run by Sparsh Trust (“Sparsh”, “we”, “us”), a public charitable trust registered under the Bombay Public Trust Act. By using the website, you agree to these terms. If you do not agree with them, please do not use the website.",
      ],
    },
    {
      heading: "Using the website.",
      body: [
        "You may use this website to learn about Sparsh and its work and to get in touch with us. When using it, you agree not to:",
        {
          list: [
            "use it for anything unlawful, fraudulent or harmful;",
            "send false, misleading, offensive or spam messages through the contact form, or try to get around its spam protection;",
            "try to gain unauthorised access to the website, its administration area or the systems behind it, or disrupt how it works;",
            "copy or collect content from the website in bulk by automated means without our permission.",
          ],
        },
      ],
    },
    {
      heading: "Information on this website.",
      body: [
        "We share information about our initiatives, impact, team and partners in good faith and try to keep it accurate and up to date. Figures, descriptions and the status of initiatives may change over time, and the website is provided “as is”, without any guarantee that it is complete, current or free of errors. We may change or remove any part of the website at any time.",
      ],
    },
    {
      heading: "Donations.",
      body: [
        {
          list: [
            "No payments are taken on this website. To donate, contact us through the contact form and our team will guide you through the process and share the details you need.",
            "Donations to Sparsh are eligible for tax exemption under Section 80G of the Income Tax Act, 1961, and may be classified as CSR expenditure under the Companies Act, 2013, as stated on this website. Tax benefits depend on the law in force and your own circumstances; please check with your tax advisor.",
            "Receipts are issued as required by law, using the details you provide. Please make sure they are correct.",
            "Donations are voluntary and are generally not refundable. If you have made a donation by mistake, contact us as soon as possible and we will review your request in line with the law.",
            "Contributions from foreign sources can only be accepted as permitted under the Foreign Contribution (Regulation) Act, 2010. Please check with the Sparsh team before making a contribution from outside India.",
            "Sparsh decides how donations are used across its initiatives, in line with its objectives and the law. Where you ask for a donation to support a particular initiative, we will do our best to honour that request.",
          ],
        },
      ],
    },
    {
      heading: "Intellectual property.",
      body: [
        "The text, photographs, videos, logos and design of this website belong to Sparsh or are used with the permission of their owners. You may view and share pages from the website for personal, non-commercial purposes, for example to tell others about our work, but you may not copy, change, republish or use any of it commercially without our written permission. Newspaper and media clippings shown on the Media Coverage page remain the property of their publishers.",
      ],
    },
    {
      heading: "Links to other websites.",
      body: [
        "This website may link to, or use services from, other websites and companies (for example, Google reCAPTCHA). We are not responsible for their content or how they handle your information; their own terms and privacy policies apply.",
      ],
    },
    {
      heading: "Limitation of liability.",
      body: [
        "To the extent the law allows, Sparsh is not liable for any loss or damage arising from your use of, or inability to use, this website or from relying on any information on it. Nothing in these terms limits any liability that cannot be limited by law.",
      ],
    },
    {
      heading: "Privacy.",
      body: ["How we handle the personal information you share with us is explained in our Privacy Policy."],
      link: { label: "Read the Privacy Policy", href: "/privacy-policy" },
    },
    {
      heading: "Governing law.",
      body: ["These terms are governed by the laws of India, and any dispute relating to them or to this website is subject to the jurisdiction of the courts in India."],
    },
    {
      heading: "Changes to these terms.",
      body: ["We may update these terms from time to time. The latest version will always be on this page, with the date it was last updated at the top. Continuing to use the website after a change means you accept the updated terms."],
    },
    {
      heading: "Contact us.",
      body: [`If you have any question about these terms, email ${EMAIL} or use the contact form on this website.`],
    },
  ],
};
