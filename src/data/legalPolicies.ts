export interface PolicySubSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: { label?: string; text: string }[];
  note?: string;
}

export const LEGAL_EFFECTIVE_DATE = "December 9, 2026";

export const PRIVACY_POLICY_SECTIONS: PolicySubSection[] = [
  {
    id: "pp-introduction",
    number: "1.1",
    title: "Introduction and Company Information",
    paragraphs: [
      "Welcome to Marudhar Tours India (\"we\", \"us\", or \"our\"). Operating since 2012 from Jaipur, Rajasthan, we are a Destination Management Company and tour operator specializing in curated Rajasthan holidays, Golden Triangle circuits, private chauffeur-driven India tours, heritage stays, wildlife safaris, and same-day excursions.",
      "This Privacy Policy explains how Marudhar Tours India (website: https://marudhartoursindia.com) collects, uses, stores, protects, shares, and deletes personal data when you visit our website, submit a tour enquiry, request a bespoke itinerary, or book travel services with us.",
      "We act as a Data Fiduciary for personal data collected directly through our website and booking channels, and we align our practices with the Digital Personal Data Protection (DPDP) Act, 2023 (alongside applicable DPDP Rules), the Information Technology Act, 2000, and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011."
    ],
    bullets: [
      { label: "Brand Name", text: "Marudhar Tours India" },
      { label: "Registered / Legal Entity Name", text: "[Insert Registered Business / Proprietor Legal Name, if applicable]" },
      { label: "Office Address", text: "P.No.2, Kamal Gatta Colony, Talkatora Road, Jaipur, Rajasthan – 302002, India" },
      { label: "Official Contact", text: "Email: info@marudhartoursindia.com | Phone / WhatsApp: +91 95095 99502" }
    ]
  },
  {
    id: "pp-information-collected",
    number: "1.2",
    title: "Information We Collect",
    paragraphs: [
      "To design personalized itineraries, provide accurate quotations, and confirm travel arrangements with hotels, transport operators, and local authorities, we collect only personal data that is necessary and relevant to your travel enquiry or booking:"
    ],
    bullets: [
      { label: "Customer Name and Contact Details", text: "Full name, salutations, country/city of residence, and emergency contact details when provided for an active trip." },
      { label: "Email Address and Phone Number", text: "Primary email address, mobile phone number, and WhatsApp number used for sharing itineraries, quotes, and travel confirmations." },
      { label: "Travel Dates and Destinations", text: "Preferred arrival and departure dates, duration of stay, pickup/drop-off cities, number of adults and children, and requested sightseeing destinations." },
      { label: "Booking and Enquiry Information", text: "Preferred hotel tier (heritage, luxury, boutique, or standard), vehicle type, room configuration, flight/train arrival details, sightseeing preferences, and any dietary or accessibility requests you choose to share." },
      { label: "Billing and Payment-Related Information", text: "Billing name, invoicing address, GST details (if corporate billing is requested), transaction reference numbers, and payment confirmation records. We do not store full credit/debit card numbers, CVV codes, or net-banking passwords on our website servers." },
      { label: "Voluntarily Provided Information & Travel IDs", text: "Messages sent via enquiry forms, emails, or WhatsApp, and—only where required to confirm specific bookings such as hotels, domestic rail/air tickets, or restricted wildlife/monument permits—copies or details of government-issued photo IDs, passports, or visas." }
    ]
  },
  {
    id: "pp-how-we-collect",
    number: "1.3",
    title: "How We Collect Information",
    paragraphs: [
      "We collect personal data through transparent, direct interactions when you voluntarily contact us or engage with our services:"
    ],
    bullets: [
      { label: "Website Forms", text: "Details submitted through our Contact Us form, Customised Tour Planner, or Package Enquiry forms on https://marudhartoursindia.com." },
      { label: "Direct Communication", text: "Information shared directly with our Jaipur travel specialists over email (info@marudhartoursindia.com / sonusingh1985@gmail.com), phone calls, or WhatsApp (+91 95095 99502)." },
      { label: "Booking & Confirmation Workflows", text: "Guest names, room preferences, and required identification details provided after you approve a quotation to finalize hotel, chauffeur, guide, or permit reservations." },
      { label: "Standard Technical Logs", text: "Basic server-level connection logs (such as IP address, browser type, device viewport, and timestamp) automatically processed by our web hosting infrastructure strictly for security, reliability, and spam prevention." }
    ]
  },
  {
    id: "pp-how-we-use",
    number: "1.4",
    title: "How We Use Customer Information",
    paragraphs: [
      "In accordance with the notice and purpose-limitation principles under the Digital Personal Data Protection Act, 2023, we process your personal information strictly for specified, legitimate travel-service purposes:"
    ],
    bullets: [
      { label: "Itinerary Design & Quotations", text: "Preparing customized day-by-day tour proposals, price estimates, and hotel/transport options matched to your travel dates and group size." },
      { label: "Booking Fulfillment", text: "Reserving hotel rooms, heritage properties, private vehicles, licensed tour guides, monument/safari permits, and transfers on your behalf." },
      { label: "Trip Coordination & Support", text: "Sending booking vouchers, driver/guide contact details, schedule reminders, and providing real-time assistance during your journey in India." },
      { label: "Invoicing & Legal Compliance", text: "Issuing booking receipts/tax invoices, verifying hotel check-in and regulatory guest identity requirements, preventing fraud, and complying with applicable Indian tax and tourism laws." },
      { label: "Service Improvement", text: "Reviewing trip feedback you voluntarily submit to improve itinerary quality and website usability." }
    ]
  },
  {
    id: "pp-booking-payment",
    number: "1.5",
    title: "Booking and Payment Information",
    paragraphs: [
      "Enquiries submitted on our website are handled directly by our travel desk before payment is requested. When you decide to confirm a tour package, advance and balance payments are processed via [Insert Authorized Payment Modes, e.g., Bank Transfer (NEFT/RTGS/IMPS/SWIFT), UPI, or Authorized Third-Party Payment Gateway Link].",
      "Any electronic payment gateway transactions are executed directly on the respective bank or PCI-DSS compliant payment processor's secure interface. Marudhar Tours India receives only transaction status, reference IDs, payer name, and settlement confirmation needed for booking reconciliation and statutory accounting."
    ]
  },
  {
    id: "pp-cookies",
    number: "1.6",
    title: "Cookies and Website Tracking Technologies",
    paragraphs: [
      "Cookies and browser storage are small files stored on your device to help websites function smoothly and remember your preferences. Our website uses minimal, functional technologies strictly to support user experience:"
    ],
    bullets: [
      { label: "Essential & Functional Storage", text: "Remembers basic interface states and ensures secure form submission and session stability." },
      { label: "Language Translation Preference", text: "If you use the website's language selector (powered by Google Translate), temporary translation preference cookies may be stored by Google to display pages in your chosen language." },
      { label: "Analytics & Performance Tools", text: "[Specify if any third-party analytics tool such as Google Analytics is enabled; otherwise, no cross-site behavioral advertising trackers are intentionally deployed by Marudhar Tours India]." }
    ],
    note: "You can inspect, block, or delete cookies at any time through your browser settings. Disabling strictly functional preferences such as language selection may require re-selecting your language on future visits."
  },
  {
    id: "pp-third-party-links",
    number: "1.7",
    title: "Third-Party Services and External Links",
    paragraphs: [
      "Our website may include links to or integrations with external services to assist your trip planning, including embedded Google Maps on our Contact page, WhatsApp click-to-chat links, social media pages (Instagram, Facebook), payment gateways, and official partner hotel websites.",
      "Once you navigate to an external website or use a third-party messaging or payment platform, any personal data you share there is governed by that third party's own privacy policy and security practices. We encourage reviewing the privacy notices of external service providers before submitting sensitive details."
    ]
  },
  {
    id: "pp-sharing-information",
    number: "1.8",
    title: "Sharing of Customer Information",
    paragraphs: [
      "Marudhar Tours India does not sell, rent, trade, or commercially lease customer personal data to third-party marketers or data brokers. We share relevant personal information only on a strict need-to-know basis:"
    ],
    bullets: [
      { label: "Hospitality & Travel Partners", text: "Hotels, resorts, camps, transport providers, chauffeur coordinators, licensed tour guides, and ticketing/permit desks—solely to reserve and deliver your booked itinerary." },
      { label: "Payment & Banking Institutions", text: "Authorized banks or payment gateways facilitating deposits, refunds, or verification checks." },
      { label: "Regulatory & Law Enforcement Authorities", text: "Government portals, national park/safari permit authorities, immigration/foreigner registration bodies (where mandated by Indian law), or courts when disclosure is legally required." }
    ]
  },
  {
    id: "pp-data-security",
    number: "1.9",
    title: "Data Protection and Security",
    paragraphs: [
      "We maintain reasonable technical and organizational safeguards designed to protect personal data against unauthorized access, accidental loss, alteration, or unauthorized disclosure, in alignment with the Information Technology Act, 2000 (and applicable SPDI Rules, 2011) and Section 8 of the DPDP Act, 2023:",
      "These measures include HTTPS/TLS encryption for data transmitted over our website, restricted administrative access to enquiry records, strong credential controls, and verification checks before disclosing or updating booking information. In the unlikely event of a personal data breach affecting your information, we will notify the Data Protection Board of India and affected individuals as required under applicable Indian law."
    ]
  },
  {
    id: "pp-data-retention",
    number: "1.10",
    title: "Data Retention and Deletion",
    paragraphs: [
      "We retain personal information only for as long as necessary to fulfill the travel enquiry or booking purpose for which it was collected, provide post-trip support, resolve any disputes, and satisfy mandatory statutory, accounting, or tax record-keeping obligations under Indian law.",
      "When your enquiry does not convert into a booking, or once statutory retention periods expire and there is no ongoing legal or contractual requirement to keep the data, we take reasonable steps to securely delete or anonymize your personal records."
    ]
  },
  {
    id: "pp-customer-rights",
    number: "1.11",
    title: "Customer Rights and Privacy Choices",
    paragraphs: [
      "Subject to applicable Indian law (including the Digital Personal Data Protection Act, 2023) and identity verification, you may exercise the following rights regarding personal data held by us:"
    ],
    bullets: [
      { label: "Right to Access Information", text: "Request confirmation and a summary of your personal data processed by Marudhar Tours India, along with the categories of travel partners with whom it was shared." },
      { label: "Right to Correction & Updating", text: "Request correction of inaccurate, incomplete, or outdated traveler names, contact numbers, or itinerary preferences." },
      { label: "Right to Erasure", text: "Request deletion of your personal data when it is no longer required for active bookings or statutory compliance." },
      { label: "Right to Withdraw Consent", text: "Withdraw consent previously given for enquiry follow-ups or data processing at any time (withdrawal does not affect prior lawful processing or ongoing statutory obligations)." },
      { label: "Right to Grievance Redressal & Nomination", text: "Register a privacy complaint with our Grievance Officer or nominate another individual to exercise your rights in the event of incapacity, with the right to escalate unresolved privacy grievances to the Data Protection Board of India (DPBI)." }
    ]
  },
  {
    id: "pp-childrens-privacy",
    number: "1.12",
    title: "Children's Privacy",
    paragraphs: [
      "Our website and travel booking contracts are intended for use by adults aged 18 years and older. We do not knowingly allow minors under 18 to submit independent bookings or enquiries without parental involvement, nor do we engage in behavioral tracking or targeted advertising directed at children.",
      "Where minor travelers accompany a family or group tour, their names, ages, or required travel permit/hotel details are collected solely from a parent or lawful guardian with verifiable consent strictly to arrange child-friendly accommodation, tickets, or sightseeing permits."
    ]
  },
  {
    id: "pp-updates",
    number: "1.13",
    title: "Updates to the Privacy Policy",
    paragraphs: [
      "We may revise this Privacy Policy periodically to reflect updates in our travel services, operational practices, or Indian data protection rules (including phased rules notified under the DPDP Act, 2023).",
      "Whenever changes are published, the \"Last Updated\" date at the top of this page will be revised accordingly. We encourage travelers to review this page prior to submitting new enquiries or bookings."
    ]
  },
  {
    id: "pp-contact-privacy",
    number: "1.14",
    title: "Contact Information for Privacy-Related Queries",
    paragraphs: [
      "For questions about this Privacy Policy, requests to access, correct, or delete personal data, or to lodge a privacy grievance, please contact our designated Grievance Officer:"
    ],
    bullets: [
      { label: "Grievance Officer / Privacy Contact", text: "[Insert Name of Designated Grievance Officer, Marudhar Tours India]" },
      { label: "Email Address", text: "info@marudhartoursindia.com (Subject line: Privacy / Data Request)" },
      { label: "Phone / WhatsApp", text: "+91 95095 99502 (Monday – Sunday, 09:00 AM – 08:00 PM IST)" },
      { label: "Office Address", text: "P.No.2, Kamal Gatta Colony, Talkatora Road, Jaipur, Rajasthan – 302002, India" },
      { label: "Response Timeline", text: "Written complaints are acknowledged within 48 hours and addressed within 30 days of receipt in line with applicable Indian rules." }
    ]
  }
];

export const TERMS_AND_CONDITIONS_SECTIONS: PolicySubSection[] = [
  {
    id: "tc-introduction",
    number: "2.1",
    title: "Introduction and Acceptance of Terms",
    paragraphs: [
      "These Terms & Conditions govern your use of https://marudhartoursindia.com and all travel enquiries, custom itineraries, tour packages, hotel reservations, transfers, and sightseeing services arranged by Marudhar Tours India (Jaipur, Rajasthan, India).",
      "By browsing this website, submitting an enquiry, paying an advance deposit, or accepting a Booking Confirmation Voucher, you confirm that you have read, understood, and agreed to be bound by these Terms & Conditions, together with our Privacy Policy and any package-specific inclusions or supplier rules communicated in writing during booking."
    ]
  },
  {
    id: "tc-eligibility",
    number: "2.2",
    title: "Website Usage and Eligibility",
    paragraphs: [
      "To submit a binding tour booking or make payments with Marudhar Tours India, you must be at least 18 years of age and legally capable of entering into a valid contract under the Indian Contract Act, 1872. If you book on behalf of a group, family, or corporate team, you represent that you are authorized to accept these terms for all participating travelers.",
      "All itineraries, photographs, descriptions, and text published on this website are the intellectual property of Marudhar Tours India or licensed respectfully for display. You agree not to copy, scrape, republish, or misuse website content for unauthorized commercial purposes, and not to disrupt website security or submit automated/fraudulent enquiries."
    ]
  },
  {
    id: "tc-packages-services",
    number: "2.3",
    title: "Tour Packages and Travel Services",
    paragraphs: [
      "Marudhar Tours India curates multi-day Rajasthan and India holiday packages, Golden Triangle tours, Same-Day excursions, spiritual circuits, desert safaris, wildlife trips, and bespoke custom itineraries. Because our tours are tailored rather than mass-produced, descriptions and starting prices displayed online are indicative guides.",
      "The exact scope of your tour—including hotel names and room categories, meal plans (such as breakfast or half-board), private vehicle type, chauffeur inclusions, monument guide coverage, and specific exclusions (such as monument entry fees, flights, personal expenses, or travel insurance unless explicitly added)—will be detailed in your written Final Quotation and Booking Confirmation Voucher."
    ]
  },
  {
    id: "tc-booking-process",
    number: "2.4",
    title: "Booking Process and Confirmation",
    paragraphs: [
      "Submitting an online enquiry or custom trip request does not automatically create a confirmed reservation. A booking follows this clear sequence:"
    ],
    bullets: [
      { label: "1. Enquiry & Custom Proposal", text: "We review your preferred dates, destinations, and preferences and share a tailored written quotation." },
      { label: "2. Verification & Availability Check", text: "All quoted hotels, heritage stays, safari permits, and transport are subject to live availability at the time of confirmation." },
      { label: "3. Booking Advance & Voucher", text: "Your booking becomes confirmed only upon receipt of the agreed booking advance deposit and issuance of a written Booking Confirmation Voucher from info@marudhartoursindia.com." }
    ]
  },
  {
    id: "tc-payments",
    number: "2.5",
    title: "Advance Payments and Balance Payments",
    paragraphs: [
      "Booking prices, applicable taxes (including GST where applicable under Indian tax law), advance deposit amounts, and balance payment due dates are transparently stated in your written Booking Quotation prior to confirmation.",
      "Unless otherwise specified on your Booking Confirmation Voucher, payments are structured in stages—an initial Booking Advance to lock hotel rooms, transport, and high-demand permits, followed by the Balance Payment due prior to or upon arrival as stated on your confirmed invoice: [Insert Standard Advance Deposit % and Balance Due Window, e.g., As Specified in Your Confirmed Booking Voucher].",
      "Payments are accepted via [Insert Authorized Modes: Bank Transfer / UPI / Authorized Payment Link]. Any international remittance charges, bank wire fees, or currency conversion spreads levied by the customer's bank are borne by the remitter unless expressly waived in writing. Failure to remit balance payments within the agreed schedule may result in supplier cancellation per applicable cancellation terms."
    ]
  },
  {
    id: "tc-cancellation-policy",
    number: "2.6",
    title: "Cancellation Policy",
    paragraphs: [
      "All cancellation requests must be sent in writing from the booking email address to info@marudhartoursindia.com. The effective date of cancellation is the date our Jaipur office receives your written notice during business hours (09:00 AM – 08:00 PM IST).",
      "Because each bespoke itinerary combines independent hotels, heritage palaces, private vehicles, domestic flights/trains, and wildlife safari permits with varying peak-season cutoff rules, exact cancellation deduction slabs are clearly communicated in your Booking Quotation and Booking Confirmation Voucher prior to advance payment: [Insert Agency Cancellation Slabs or Refer to Package-Specific Booking Voucher Terms].",
      "Certain bookings—including confirmed wildlife safari permits (such as Ranthambore), special festive dates (Diwali, Pushkar Fair, New Year peak weeks), issued rail/air tickets, or non-refundable heritage property promotional rates—may carry strict 100% supplier cancellation rules as disclosed at booking. In accordance with the Consumer Protection (E-Commerce) Rules, 2020, Marudhar Tours India will never levy arbitrary cancellation charges if we unilaterally cancel a confirmed service without customer fault."
    ]
  },
  {
    id: "tc-refund-policy",
    number: "2.7",
    title: "Refund Policy and Refund Processing Time",
    paragraphs: [
      "Eligible refunds are calculated strictly after accounting for actual non-refundable supplier deposits, third-party ticketing/permit fees, and disclosed cancellation terms specified on your Booking Confirmation Voucher.",
      "Approved refunds are credited back to the customer's original source of payment (original bank account, UPI, or card payment method) rather than locked into store credits, unless you explicitly choose a future travel credit in writing.",
      "Once the cancellation and partner hotel/supplier settlement amounts are reconciled, refunds are initiated within [Insert Working Days Window, e.g., X–Y Business Days after written cancellation confirmation], subject to banking and international remittance clearing times."
    ]
  },
  {
    id: "tc-rescheduling",
    number: "2.8",
    title: "Rescheduling and Modification of Bookings",
    paragraphs: [
      "Requests to modify travel dates, upgrade/change hotels, alter pickup locations, or adjust passenger counts must be submitted in writing as early as possible.",
      "All modifications are subject to room, vehicle, and permit availability on the revised dates and any seasonal tariff, hotel rate, or supplier amendment differences. If a postponement requires cancelling existing non-refundable hotel/permit bookings, applicable amendment or cancellation costs communicated by the supplier will apply after your approval."
    ]
  },
  {
    id: "tc-hotel-terms",
    number: "2.9",
    title: "Hotel Accommodation Terms",
    paragraphs: [
      "Hotel check-in and check-out follow each property's official policy (commonly check-in around 02:00 PM and check-out around 11:00 AM – 12:00 PM across India). Early check-in or late check-out is strictly subject to room availability and may incur extra charges billed directly by the hotel.",
      "Room types, bedding (twin/double), extra mattresses for children/third guests, and included meals are provided strictly as stated on your Booking Confirmation Voucher. Any incidental expenses—such as laundry, minibar, spa, room service, telephone calls, or additional meals—must be settled directly with the hotel prior to checkout. Should an unforeseen property closure or overbooking occur, we will arrange a comparable or higher-category alternative property in the same destination."
    ]
  },
  {
    id: "tc-transportation",
    number: "2.10",
    title: "Transportation and Vehicle Arrangements",
    paragraphs: [
      "Private tour transportation is provided in well-maintained, chauffeur-driven air-conditioned vehicles suited to your group size (such as Sedan, SUV, or Tempo Traveller), as specified in your confirmation voucher.",
      "In hilly terrain (such as Mount Abu or steep fort approaches) or when stationary at parking zones, air-conditioning may be paused temporarily for vehicle engine safety or local idling regulations. Chauffeurs operate within safe Indian road-safety driving hours and legal route permits; any additional out-of-itinerary detours, extra kilometer usage, or late-night overtime beyond voucher terms will be communicated transparently prior to execution."
    ]
  },
  {
    id: "tc-itinerary-changes",
    number: "2.11",
    title: "Itinerary Changes and Unforeseen Circumstances",
    paragraphs: [
      "Monument schedules, local festival processions, VIP movement, traffic diversions, weather shifts, or weekly monument closures (for example, the Taj Mahal in Agra remains closed every Friday) can occasionally affect sightseeing order.",
      "While we strive to deliver every listed experience, Marudhar Tours India reserves the right to adjust the daily sightseeing sequence or suggest comparable local alternatives in consultation with you when operational conditions require it, keeping your overall comfort and trip quality paramount."
    ]
  },
  {
    id: "tc-force-majeure",
    number: "2.12",
    title: "Force Majeure",
    paragraphs: [
      "Neither Marudhar Tours India nor the customer shall be held liable for failure or delay in performing contractual obligations due to events beyond reasonable human control (\"Force Majeure\"), including natural disasters, floods, earthquakes, extreme weather, pandemics, public health advisories, civil unrest, strikes, road blockades, war, airspace closures, or sudden government/wildlife authority shutdowns.",
      "In a Force Majeure situation affecting your itinerary, we will work closely with you and our partner hotels/suppliers to offer practical date rescheduling or pass through any recoverable refunds received from third-party suppliers without levying unjustified agency penalties."
    ]
  },
  {
    id: "tc-customer-responsibilities",
    number: "2.13",
    title: "Customer Responsibilities",
    paragraphs: [
      "Travelers are expected to provide accurate passenger names (matching passport/government ID), adhere to agreed pickup timings for transfers, trains, flights, and guided excursions, and follow local laws, cultural etiquette, and safety briefings—especially inside heritage monuments, temples, deserts, and wildlife reserves.",
      "Guests are responsible for any accidental damage caused by them to hotel property or hired vehicles and must behave respectfully toward chauffeurs, guides, hospitality staff, and fellow travelers."
    ]
  },
  {
    id: "tc-travel-documents",
    number: "2.14",
    title: "Travel Documents, Identification and Permits",
    paragraphs: [
      "Carry original valid identification at all times during travel in India, as hotels, domestic airlines, railways, and national parks require ID verification by law:"
    ],
    bullets: [
      { label: "International Travelers", text: "Must carry a valid passport (typically with at least 6 months validity beyond return date) and an active, appropriate Indian Visa or e-Visa. You are solely responsible for securing visas and vaccinations prior to departure." },
      { label: "Domestic / Indian Travelers", text: "Must carry valid Government of India photo identification (such as Aadhaar Card, Passport, Voter ID, or Driving License) for hotel check-in and monument/safari permits." },
      { label: "Restricted Permits", text: "For wildlife safaris (e.g., Ranthambore) or permit zones, exact ID numbers must be submitted accurately in advance; mismatched IDs may lead to entry denial by forest authorities." }
    ]
  },
  {
    id: "tc-health-safety",
    number: "2.15",
    title: "Health, Safety and Personal Belongings",
    paragraphs: [
      "Please inform us in writing before booking if any traveler has medical conditions, mobility limitations, allergies, or special dietary needs so we can plan appropriate pacing, accessible rooms, and suitable dining stops.",
      "Travel, health, baggage loss, and trip-cancellation insurance are NOT included by default in our packages (though assistance in adding coverage can be requested prior to travel). We strongly recommend every traveler purchase comprehensive travel insurance before departure. Personal belongings, passports, cameras, jewelry, cash, and luggage remain the traveler's responsibility throughout hotels, monuments, and vehicle stops."
    ]
  },
  {
    id: "tc-delays-noshow",
    number: "2.16",
    title: "Delays, Missed Departures and No-Show Policy",
    paragraphs: [
      "If your incoming flight or train is delayed, or you encounter unexpected delays en route, please notify our tour coordinator or assigned chauffeur immediately by phone or WhatsApp (+91 95095 99502) so we can adjust pickup scheduling where feasible.",
      "In case of a \"No-Show\"—failing to arrive at a confirmed hotel, transfer pickup, train, or excursion without prior notice—or missing a scheduled departure due to late arrival, hotels and third-party suppliers typically treat the reservation as forfeited with zero refund. Any alternative transport, extra hotel nights, or replacement tickets required due to missed connections or late arrivals are payable by the traveler."
    ]
  },
  {
    id: "tc-third-party",
    number: "2.17",
    title: "Third-Party Service Providers",
    paragraphs: [
      "While Marudhar Tours India carefully vets partner hotels, safari operators, airlines, Indian Railways, and local activity providers, each independent supplier operates under its own terms, safety standards, and statutory obligations.",
      "In accordance with the Consumer Protection Act, 2019, we remain accountable for coordinating booked package components transparently and assisting you promptly with supplier follow-ups, while independent carrier delays, weather cancellations by airlines/railways, or external supplier operational rules remain subject to those providers' conditions."
    ]
  },
  {
    id: "tc-limitation-liability",
    number: "2.18",
    title: "Limitation of Liability",
    paragraphs: [
      "Nothing in these Terms & Conditions limits or excludes any statutory consumer rights you hold under the Consumer Protection Act, 2019 against confirmed deficiency in service or unfair trade practice attributable directly to Marudhar Tours India.",
      "To the extent permitted under applicable Indian law, Marudhar Tours India shall not be liable for indirect, incidental, or consequential losses, personal injury, property theft, or service disruptions caused by Force Majeure events, independent public carriers (airlines/railways), guest negligence, or non-compliance with travel document and safety guidelines."
    ]
  },
  {
    id: "tc-disputes",
    number: "2.19",
    title: "Complaints and Dispute Resolution",
    paragraphs: [
      "If any concern arises regarding your hotel room, vehicle, guide, or itinerary during your tour, please notify our Jaipur operations desk or trip coordinator (+91 95095 99502 / info@marudhartoursindia.com) immediately so we can resolve the issue in real time before your trip continues.",
      "For formal post-trip complaints or billing/refund grievances, please email our Grievance Officer within 15 days of tour completion with your Booking Reference Number and supporting details. Under the Consumer Protection (E-Commerce) Rules, 2020, written complaints are acknowledged within 48 hours and resolved within 30 days. Customers also retain their statutory right to seek redressal through the National Consumer Helpline (NCH) or appropriate Consumer Disputes Redressal Commissions in India."
    ]
  },
  {
    id: "tc-governing-law",
    number: "2.20",
    title: "Governing Law and Jurisdiction (India)",
    paragraphs: [
      "These Terms & Conditions, your privacy notice, and all bookings arranged through Marudhar Tours India are governed by and construed in accordance with the laws of India.",
      "Subject to applicable statutory rights under the Consumer Protection Act, 2019 regarding consumer forum jurisdiction, all civil disputes arising out of or relating to our services shall fall under the exclusive jurisdiction of the competent courts situated in Jaipur, Rajasthan, India."
    ]
  },
  {
    id: "tc-changes",
    number: "2.21",
    title: "Changes to Terms & Conditions",
    paragraphs: [
      "Marudhar Tours India reserves the right to update these Terms & Conditions to maintain clarity and compliance with evolving travel regulations or Indian consumer laws. Updated terms take effect from the \"Last Updated\" date published on this page; confirmed bookings remain governed by the written terms provided at the time your booking was confirmed."
    ]
  },
  {
    id: "tc-contact",
    number: "2.22",
    title: "Contact Information",
    paragraphs: [
      "If you need clarification on any clause of these Terms & Conditions before confirming your Rajasthan or India journey, please reach out directly:"
    ],
    bullets: [
      { label: "Travel Agency", text: "Marudhar Tours India" },
      { label: "Address", text: "P.No.2, Kamal Gatta Colony, Talkatora Road, Jaipur, Rajasthan – 302002, India" },
      { label: "Phone / WhatsApp", text: "+91 95095 99502" },
      { label: "Email", text: "info@marudhartoursindia.com | sonusingh1985@gmail.com" },
      { label: "Official Website", text: "https://marudhartoursindia.com" }
    ]
  }
];
