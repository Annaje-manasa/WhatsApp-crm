import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  robots: { index: true, follow: true },
};

const CONTACT_EMAIL = 'work.margam360@gmail.com';

const SECTIONS: { id?: string; title: string; paragraphs?: string[]; items?: string[] }[] = [
  {
    title: 'Who we are',
    paragraphs: [
      'Margam360 uses this WhatsApp customer relationship management (CRM) system to talk with customers and people who enquire about our services. This policy explains what information the system holds and what we do with it.',
    ],
  },
  {
    title: 'What we collect',
    items: [
      'Your phone number and WhatsApp profile name.',
      'Messages you send to us and messages we send to you, including photos, videos, voice notes and documents.',
      'Delivery information, such as whether a message was sent, delivered or read.',
      'Details our team adds about you, such as your name, email address, company, city, tags, notes and sales status.',
      'For our own team members: name, email address and sign-in details.',
    ],
  },
  {
    title: 'How we use it',
    items: [
      'To reply to your questions and provide our services.',
      'To send updates, reminders and offers on WhatsApp. You can ask us to stop at any time.',
      'To organise and follow up on customer enquiries.',
      'To keep the system secure and working.',
    ],
  },
  {
    title: 'Who handles it',
    paragraphs: [
      'We do not sell your information. It is processed by the services that run the system, and it may be stored or processed outside your country:',
    ],
    items: [
      'Meta (WhatsApp Business Platform), which delivers the messages.',
      'Supabase, which stores the database and files.',
      'Hostinger, which hosts the website.',
      'An AI service provider, only if AI-assisted replies are turned on. Message text is then sent to that provider to prepare a reply.',
    ],
  },
  {
    title: 'How long we keep it',
    paragraphs: [
      'We keep information for as long as we need it to serve you or to meet legal requirements, or until you ask us to delete it.',
    ],
  },
  {
    title: 'Cookies',
    paragraphs: [
      'The system uses cookies and browser storage to keep team members signed in and to remember display settings. It does not use them for advertising.',
    ],
  },
  {
    id: 'data-deletion',
    title: 'How to have your data deleted',
    paragraphs: [
      `Email ${CONTACT_EMAIL} with the subject "Delete my data" and tell us the WhatsApp number you used. We may ask you to confirm that the number is yours.`,
      'We will delete your contact details, conversations and related records within 30 days, except anything the law requires us to keep. This does not remove messages from your own phone or records held by WhatsApp itself.',
    ],
  },
  {
    title: 'Your choices and contact',
    paragraphs: [
      `You can ask to see or correct your information, or ask us to stop messaging you. Write to ${CONTACT_EMAIL}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-foreground">Privacy Policy</h1>
      <p className="mt-1 text-sm text-muted-foreground">Margam360 · Last updated 30 December 2026</p>

      {SECTIONS.map((section) => (
        <section key={section.title} id={section.id} className="mt-8 scroll-mt-4">
          <h2 className="text-lg font-medium text-foreground">{section.title}</h2>
          {section.paragraphs?.map((text) => (
            <p key={text} className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {text}
            </p>
          ))}
          {section.items && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </main>
  );
}
