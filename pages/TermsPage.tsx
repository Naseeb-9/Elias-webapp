import React from 'react';
import ReactMarkdown from 'react-markdown';

const termsContent = `
# Privacy Policy

**Elias Health Ltd** ("ELIAS Health", "we", "us", or "our") is committed to protecting the privacy of individuals who visit our website at eliashealth.ai (the "Website").

This Privacy Policy explains what personal data we collect through this Website, how we use it, and your rights in relation to that data.

This policy applies to the Website only. If you use the ELIAS product or application, a separate privacy policy and terms of use will apply.

**Last updated:** March 25, 2026

---

## 1. Who we are

**Elias Health Ltd**
71-75 Shelton Street, Covent Garden, London WC2H 9JQ, United Kingdom
Company number: [Insert]

Elias Health Ltd is the data controller for personal data collected through this Website.

We also comply with Malaysia's Personal Data Protection Act 2010 (PDPA) where applicable.

---

## 2. What personal data we collect

We collect personal data that you voluntarily provide to us when you interact with this Website:

**Contact form submissions**
- Full name
- Email address
- Phone number (if provided)
- Inquiry category
- Message content

**Email subscriptions**
- Email address

**Automatically collected data**
When you visit the Website, we may automatically collect certain technical information, including:
- IP address
- Browser type and version
- Operating system
- Pages visited and time spent on the Website
- Referring website
- Device type

This data is collected through cookies and similar technologies. See Section 6 (Cookies) below.

---

## 3. How we use your personal data

We use the personal data we collect for the following purposes:

- To respond to your enquiries submitted through the contact form
- To schedule product demonstrations when requested
- To send you updates about ELIAS Health if you have subscribed to our mailing list
- To improve our Website and understand how visitors use it
- To comply with legal obligations

We do not use your personal data for automated decision-making or profiling.

---

## 4. Legal basis for processing

We process your personal data on the following legal bases under the UK General Data Protection Regulation (UK GDPR):

- **Consent** — when you submit a contact form, subscribe to our mailing list, or accept non-essential cookies.
- **Legitimate interests** — to analyse Website usage and improve our services, where this does not override your rights and freedoms.
- **Legal obligation** — where we are required to process your data to comply with applicable law.

---

## 5. How we share your personal data

We do not sell, rent, or trade your personal data to third parties.

We may share your personal data with:

- **Service providers** who assist us in operating the Website and managing communications (for example, email hosting, form handling, and website analytics providers). These providers process data on our behalf and are contractually required to protect your data.
- **Legal and regulatory authorities** where we are required to do so by law or in connection with legal proceedings.

Where personal data is transferred outside the United Kingdom, we ensure that appropriate safeguards are in place in accordance with UK GDPR.

---

## 6. Cookies

This Website may use cookies and similar technologies to improve your browsing experience and to analyse how the Website is used.

**Essential cookies** are necessary for the Website to function and cannot be switched off.

**Analytics cookies** help us understand how visitors interact with the Website. These are only set with your consent.

You can manage your cookie preferences through your browser settings. Most browsers allow you to refuse or delete cookies. Please note that disabling cookies may affect the functionality of the Website.

---

## 7. Data retention

We retain your personal data only for as long as is necessary:

- **Contact form submissions**: up to 12 months from the date of your enquiry, unless an ongoing relationship is established.
- **Email subscriptions**: until you unsubscribe.
- **Automatically collected data**: up to 12 months.

After the retention period, your data is securely deleted or anonymised.

---

## 8. Your rights

Under UK GDPR, you have the following rights in relation to your personal data:

- Right to access your personal data
- Right to rectification of inaccurate data
- Right to erasure (right to be forgotten)
- Right to restrict processing
- Right to data portability
- Right to object to processing
- Right to withdraw consent at any time
- Right to lodge a complaint with the Information Commissioner's Office (ICO) at ico.org.uk

To exercise any of these rights, contact us at privacy@eliashealth.ai.

---

## 9. Third-party links

This Website may contain links to third-party websites, including scheduling tools and social media platforms. We are not responsible for the privacy practices of these third-party websites.

---

## 10. Children's privacy

This Website is not directed at individuals under the age of 18. We do not knowingly collect personal data from children. If we become aware that we have collected personal data from a child, we will take steps to delete it promptly.

---

## 11. Security

We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the internet or method of electronic storage is completely secure.

---

## 12. Changes to this policy

We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last updated" date.

---

## 13. Governing law

This Privacy Policy is governed by and construed in accordance with the laws of England and Wales. Any disputes arising from this policy shall be subject to the exclusive jurisdiction of the courts of England and Wales.

---

## 14. Contact us

If you have any questions about this Privacy Policy or wish to exercise your data protection rights:

**Email:** privacy@eliashealth.ai

**Elias Health Ltd**
71-75 Shelton Street, Covent Garden, London WC2H 9JQ, United Kingdom
`;

const TermsPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-24 px-8">
            <div className="max-w-4xl mx-auto">
                <div className="prose prose-slate dark:prose-invert max-w-none 
                    prose-headings:text-slate-900 dark:prose-headings:text-white 
                    prose-p:text-slate-600 dark:prose-p:text-slate-400 
                    prose-strong:text-slate-900 dark:prose-strong:text-white
                    prose-a:text-elias-purple hover:prose-a:text-[#5236a1]
                    prose-hr:border-slate-200 dark:prose-hr:border-slate-800">
                    <ReactMarkdown>{termsContent}</ReactMarkdown>
                </div>
            </div>
        </div>
    );
};

export default TermsPage;
