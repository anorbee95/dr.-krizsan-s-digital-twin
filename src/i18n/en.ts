import type { Dict } from "./hu";
import { privacyEn } from "./privacy.en";

export const en: Dict = {
  dateLocale: "en-GB",
  nav: {
    home: "Home",
    about: "About me",
    areas: "Practice areas",
    posts: "Articles",
    contact: "Contact",
  },
  common: {
    consult: "I'd like a consultation!",
    office: "Office",
    email: "Email",
    phone: "Phone",
    kasz: "Bar ID (KASZ)",
    logoAlt: "dr. Zoltán Krizsán, attorney-at-law",
    menu: "Menu",
    whatsapp: "Send a WhatsApp message",
    language: "Language",
  },
  meta: {
    home: {
      title: "dr. Zoltán Krizsán, Attorney-at-Law | Budapest Law Office",
      description:
        "Dedication, expertise, results – dr. Zoltán Krizsán, attorney-at-law in Budapest. Contracts, real estate, insurance and traffic law, litigation.",
      ogTitle: "dr. Zoltán Krizsán, Attorney-at-Law | Budapest",
      ogDescription:
        "Your legal partner for confident decisions. Legal advice and representation for individuals and businesses.",
    },
    about: {
      title: "About me | dr. Zoltán Krizsán, Attorney-at-Law",
      description:
        "About dr. Zoltán Krizsán: law degree, LL.M. in economic law, experience in insurance and civil law.",
      ogTitle: "About me | dr. Zoltán Krizsán, Attorney-at-Law",
      ogDescription: "Career, experience and languages – get to know your attorney.",
    },
    areas: {
      title: "Practice areas | dr. Zoltán Krizsán, Attorney-at-Law",
      description:
        "Contract law, real estate, corporate law, employment law, traffic and insurance law, damages, debt collection and litigation in Budapest.",
      ogTitle: "Practice areas | dr. Zoltán Krizsán, Attorney-at-Law",
      ogDescription:
        "Legal advice and representation for individuals and businesses in nine areas of law.",
    },
    posts: {
      title: "Articles | dr. Zoltán Krizsán, Attorney-at-Law",
      description:
        "Clear legal articles on traffic law, real estate, insurance, employment law and damages by dr. Zoltán Krizsán.",
      ogTitle: "Articles | dr. Zoltán Krizsán, Attorney-at-Law",
      ogDescription: "Legal topics explained in plain language.",
    },
    contact: {
      title: "Contact | dr. Zoltán Krizsán, Attorney-at-Law",
      description:
        "Get in touch: 1061 Budapest, Andrássy út 5. II/5., office@drkrizsan.com, +36 30 724 0904.",
      ogTitle: "Contact | dr. Zoltán Krizsán, Attorney-at-Law",
      ogDescription: "Briefly describe your legal question and I will reply shortly.",
    },
    privacy: {
      title: "Privacy policy | dr. Zoltán Krizsán, Attorney-at-Law",
      description:
        "Privacy notice of drkrizsan.com: scope, purpose and legal basis of data processing, and the rights of data subjects.",
      ogTitle: "Privacy policy",
      ogDescription: "Privacy notice for the website of dr. Zoltán Krizsán, attorney-at-law.",
    },
  },
  home: {
    kicker: "Dedication, expertise, results",
    h1: "Your legal partner for confident decisions",
    lead: "dr. Zoltán Krizsán, attorney-at-law – legal advice and representation for individuals and businesses, in Budapest and throughout Hungary.",
    welcome: "Welcome!",
    intro: [
      "I believe that representing my client's interests is one of my most important duties. This is not achieved by reciting legal jargon word for word, which – let's face it – is convoluted and hard to digest. As an attorney, it is my responsibility to find a solution to your legal question in a simple and clear way, while also explaining the risks.",
      "I am at the disposal of both private and corporate clients. In addition to my Budapest office, I assist clients with legal matters arising anywhere in the country, in both out-of-court and court proceedings. I also provide legal advice and representation in domestic and international matters. Besides my native language, I offer my services in professional English and German. I speak French at a conversational level and Russian at a basic level.",
      "When entrusted with your matter, I carry out my work according to the following values:",
    ],
    values: [
      "Dedication – I treat every case as my own",
      "Expertise – up-to-date legal knowledge and practice",
      "Results – my goal is to enforce your interests",
      "Clarity – plain answers instead of legal jargon",
    ],
    areasLead: "I assist private and corporate clients in the following areas of law.",
    areasMore: "Learn more",
    postsTitle: "Latest articles",
    postsEmpty: "New articles will be published here soon.",
    contactTitle: "Get in touch",
    contactLead:
      "Briefly describe your legal question and I will reply shortly. Personal consultations by prior appointment.",
  },
  practiceAreas: [
    {
      id: "szerzodesek-joga",
      title: "Contract law",
      items: [
        "Classic civil law contracts",
        "Service and works contracts",
        "Cooperation and non-disclosure agreements",
        "General terms and conditions",
        "Consumer protection law (warranty, guarantee)",
      ],
    },
    {
      id: "ingatlanjog",
      title: "Real estate law",
      items: [
        "Transfer of ownership of real estate (sale, gift)",
        "Warranty and guarantee concerning real estate; protection of possession",
        "Leases; co-ownership",
        "Rights of use (usufruct, building rights)",
        "Land registry",
      ],
    },
    {
      id: "biztositasi-jog",
      title: "Insurance law",
      items: [
        "Enforcing insurance claims",
        "Challenging rejected claims",
        "Questions of premiums and lack of insurance cover",
      ],
    },
    {
      id: "kozlekedesi-jog",
      title: "Traffic law (motor vehicle disputes)",
      items: [
        "Traffic accidents – legal proceedings (for the party causing or suffering the accident)",
        "Criminal proceedings following a traffic accident",
        "Withdrawal of driving licence",
        "Petty offence proceedings",
        "Traffic matters abroad",
      ],
    },
    {
      id: "gazdasagi-es-tarsasagi-jog",
      title: "Business and corporate law",
      items: [
        "Formation, amendment, transformation and voluntary liquidation of companies",
        "Bankruptcy and liquidation proceedings, compulsory strike-off",
        "Associations, foundations",
        "Corporate documents (e.g. shareholders' agreements, syndicate agreements)",
      ],
    },
    {
      id: "munkajog",
      title: "Employment law",
      items: [
        "Employment contracts and amendments (for employees and employers)",
        "Non-compete and study agreements",
        "(Unlawful) termination of employment",
        "Employment policies",
        "Works agreements, collective agreements",
      ],
    },
    {
      id: "perkepviselet",
      title: "Litigation",
      items: [
        "Civil litigation and non-contentious proceedings",
        "Administrative disputes (administrative litigation)",
        "Criminal proceedings",
        "Alternative dispute resolution",
      ],
    },
    {
      id: "koveteleskezeles",
      title: "Debt collection",
      items: [
        "Payment reminders, orders for payment",
        "Settlements and acknowledgements of debt",
        "Enforcing claims in enforcement proceedings",
      ],
    },
    {
      id: "karterites",
      title: "Damages",
      items: [
        "Legal advice and representation for the injuring party or the injured party",
        "Grievance award (non-pecuniary damages)",
        "Violation of personality rights",
        "Accidents, liability insurance",
      ],
    },
  ],
  areaDetails: [
    {
      id: "szerzodesek-joga",
      title: "Contract law",
      paragraphs: [
        "We encounter contracts countless times in everyday life. I believe that a properly prepared contract best protects the client's interests and minimises risks, whether an individual or a company is on the other side of the relationship. Whether it is drafting a contract or simply reviewing one, as an attorney it is important to me that a document is not only legally sound but also clear and unambiguous.",
        "My services include, among others:",
      ],
      bullets: [
        "preparing and drafting contracts, non-disclosure and cooperation agreements",
        "handling contractual disputes, out-of-court and court representation",
        "amending and terminating contracts",
        "drafting general terms and conditions",
      ],
    },
    {
      id: "ingatlanjog",
      title: "Real estate law",
      paragraphs: [
        "I provide my clients with comprehensive legal support in real estate law, covering every question related to the property's:",
      ],
      bullets: [
        "sale (on both the seller's and the buyer's side),",
        "donation,",
        "lease (on both the tenant's and the landlord's side),",
        "development (e.g. construction, plot division),",
        "possession (trespass, protection of possession) and",
        "ownership (e.g. co-ownership, usufruct).",
      ],
      closing: "Feel free to contact me with your real estate question!",
    },
    {
      id: "gazdasagi-es-tarsasagi-jog",
      title: "Business and corporate law",
      paragraphs: [
        "I also provide legal advice and representation in matters concerning companies, associations, foundations, sole proprietorships and other legal entities (e.g. company formation, registration of changes).",
        "In corporate matters, precise knowledge of business law matters most when a company ceases to exist for any reason: bankruptcy and liquidation, voluntary liquidation and compulsory strike-off proceedings. How creditors are treated, and the conduct and liability of executive officers, are far from irrelevant when a company is wound up.",
        "Elements of business law also arise in insurance and damages matters. With the knowledge gained through my LL.M. degree in this field, I offer you tailored legal solutions in this area of law.",
      ],
    },
    {
      id: "kozlekedesi-jog",
      title: "Traffic law (motor vehicle disputes)",
      paragraphs: [
        "A very broad area of law in which I have gained experience in every segment during my practice so far. My dozens of articles and interviews on traffic law are based, among others, on the following real-life situations resolved in practice:",
      ],
      bullets: [
        "defective performance of a used vehicle – deadline and scope of warranty and guarantee",
        "minor collisions and what to do after an accident",
        "knowing when to say no to the police in criminal or petty offence proceedings – even afterwards",
        "the basis and consequences of on-the-spot fines",
        "the legal basis of the uninsured vehicle fee",
        "when does the insurer declare a vehicle a total loss – do you have to accept it?",
        "penalty points and reducing them; what to do when your licence is withdrawn",
        "driving bans – not only for road vehicle categories",
        "petty offences and administrative violations – fines for unfounded acts; what are the options in case of detention or imprisonment?",
      ],
      closing:
        "Sometimes a single letter to the injuring party, insurer, seller or authority is enough to close a legal matter. Often, however, the road to justice is a rocky one. I also take on international matters, and you are welcome to contact me in criminal or petty offence proceedings beyond the cases above.",
    },
    {
      id: "munkajog",
      title: "Employment law",
      paragraphs: [
        "There are many misconceptions about the rights and obligations of employers and employees. When establishing, maintaining, amending or terminating an employment relationship, it is worth seeing clearly and briefly consulting about the options and the parties' positions. You can count on me before making important decisions and signing documents.",
        "If the trouble is bigger, I will help you as well – even in employment litigation!",
      ],
    },
    {
      id: "perkepviselet",
      title: "Litigation",
      paragraphs: [
        "There is no need to be afraid of court proceedings. One thing is certain: with a prepared, conscientious attorney experienced in the courtroom behind you, you will have far less hassle. I am a supporter of innovative non-contentious proceedings and alternative dispute resolution (e.g. conciliation boards, notarial proceedings), which are increasingly adapted to the possibilities of the online world.",
        "In criminal and administrative matters, too, faster and more \"client-friendly\" procedures are coming to the fore – it is worth knowing that in many cases you can initiate them yourself, and you will be much better off for it.",
        "Keeping track of deadlines, preparing submissions properly, strict formal and substantive requirements, legal remedies: don't struggle with these yourself! You can rely on my experience in civil, administrative, employment, criminal and other non-contentious proceedings!",
      ],
    },
    {
      id: "koveteleskezeles",
      title: "Debt collection",
      paragraphs: [
        "Do I have to go straight to court if I have a claim against someone? I am being threatened with the collection of a debt that became time-barred ten years ago – is that lawful? I received a document from a notary about an order for payment – what should I do?",
        "I make sure you choose the most favourable, fastest and cheapest route in your situation! We may not need to talk about enforcement, but a payment reminder may not be the last step either. Learn about your rights and obligations regarding any claim – contact me today!",
      ],
    },
    {
      id: "biztositasi-jog",
      title: "Insurance law",
      paragraphs: [
        "One of the specialised areas among the services of my practice. Having seen both the insurer's and the claimant's side, I have experienced first-hand the course and intricacies of claims settlement, the responsibility of experts, the parties' objections and the pitfalls of the procedure.",
        "What you can count on me for in the determined representation of your interests:",
      ],
      bullets: [
        "precise interpretation of the terms of the insurance contract – is it worth suing or not?",
        "using alternative dispute resolution (e.g. conciliation boards) before litigation for fast, cost-effective enforcement",
        "precisely determining the insurance amount that can be claimed",
        "enforcing a legitimate claim in full, taking the case to the highest forum if necessary.",
      ],
      closing:
        "Whether your insurance problem arises as an individual or as a business, my goal is for you to achieve the best possible result in insurance matters!",
    },
    {
      id: "karterites",
      title: "Damages",
      paragraphs: [
        "Often connected with insurance law, but it should be understood that there is not always an insurer on the other side covering the damage in place of the injuring party. It is also important that damage includes not only harm to property, but also many costs (e.g. medication, dressings, time off work, towing, rental vehicle).",
        "Harm suffered by a person often calls for compensation in itself. I am familiar with court practice in awarding grievance damages (non-pecuniary damages) and I am at your disposal.",
      ],
    },
  ],
  about: {
    lead: "As an attorney, it is my responsibility to find a solution to your legal question in a simple and clear way, while also explaining the risks.",
    paragraphs: [
      "I obtained my law degree in 2020 at Pázmány Péter Catholic University. After graduating, I started my trainee attorney practice as a claims-settlement lawyer at a renowned insurance company. Beyond insurance law, I gained extensive experience in many areas of civil law and, among others, helped our clients obtain justice in real estate, damages, employment and traffic law matters, in both out-of-court and court proceedings.",
      "Further expanding my expertise, from 2022 I held a product manager position within the company. I was responsible for the legal compliance of individual insurance products, the legal support of new ideas and the management of product development projects. Alongside these duties, I also took part in handling corporate matters.",
      "In 2022 I obtained a specialised LL.M. degree in economic law. I apply the knowledge gained there many times over in my daily work, primarily in corporate law, insurance law, damages and real estate law, through their economic aspects.",
      "After passing the bar exam, I have been practising as an independent attorney based in Budapest since 2025.",
      "I assist my clients in both domestic and international matters. I provide legal advice and representation with thorough professional background work and a results-oriented approach.",
      "Besides my native language, I offer my services in professional English and German. I communicate with existing and prospective clients in French at a conversational level and in Russian at a basic level.",
    ],
  },
  areasPage: {
    lead: "I provide legal advice and representation to individuals and businesses alike.",
  },
  contact: {
    lead: "Personal consultations by prior appointment at my office in Budapest.",
    imgAlt: "Law office in Budapest",
    details: "Contact details",
    ctaKicker: "Get in touch",
    ctaLead: "Briefly describe your matter and I will get back to you soon with the best solution.",
    copied: "Copied to clipboard",
    copyFailed: "Copying failed",
  },
  posts: {
    lead: "Legal questions made clear – current topics from my practice.",
    empty: "There are no published articles yet. New articles are coming soon.",
    onlyHungarian: "Articles are currently available in Hungarian only.",
    badge: "Article",
    minutes: "min read",
    readMore: "Read more",
  },
  form: {
    name: "Name *",
    email: "Email address *",
    phone: "Phone number *",
    source: "How did you hear about me?",
    choose: "Please choose…",
    message: "Summary of your legal question *",
    consent: "By submitting this form you consent to the processing of your data in accordance with the privacy policy.",
    submit: "Send message",
    sending: "Sending…",
    errName: "Please enter your name",
    errEmail: "Invalid email address",
    errPhone: "Please enter your phone number",
    errMessage: "Please briefly summarise your legal question (at least 10 characters)",
    successToast: "Thank you for your enquiry! I will reply shortly.",
    emailWarning:
      "Your message was saved, but the email notification could not be sent. Please call for urgent matters.",
    serverConfigError:
      "We could not submit your message due to a technical issue. Please try again later.",
    failToast: "Sending failed. Please try again later.",
    doneTitle: "Thank you for your enquiry!",
    doneBefore: "I have received your message and will contact you shortly. In urgent cases, please call",
    doneAfter: ".",
    again: "Write a new message",
    sources: [
      "Google search",
      "Recommendation from a friend",
      "Social media",
      "I am a former client",
      "Press, article, interview",
      "Other",
    ],
  },
  footer: {
    disclaimer:
      "This website contains general information for informational purposes only; none of its content constitutes legal advice, an offer or an invitation to make an offer! The operator of the website accepts no liability for any decision, or its consequences, made by a visitor solely on the basis of the content of this website. The content of the website is protected by copyright.",
    chamberBefore:
      "This website is operated by dr. Zoltán Krizsán, independent attorney registered with the Budapest Bar Association under Bar ID number (KASZ) {kasz}, in accordance with the laws and internal regulations applicable to attorneys, which – together with information on client rights – are available at",
    chamberAfter: ".",
    privacy: "Privacy policy",
    consultation: "Personal consultations by prior appointment.",
    rights: "© dr. Zoltán Krizsán, attorney-at-law. All rights reserved.",
  },
  privacy: { paragraphs: privacyEn },
};
