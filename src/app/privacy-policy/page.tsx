import type { Metadata } from "next";
import {
  ShieldCheck,
  FileText,
  User,
  Phone,
  MessageSquare,
  Mail,
  Clock,
  MapPin,
  Lock,
  Database,
  Cookie,
  Share2,
  Trash2,
  Users,
  RefreshCw,
  Calendar,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import {
  AVAILABILITY_LABEL,
  BUSINESS_NAME,
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA_LABEL,
  SITE_URL,
  buildWhatsAppHref,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${BUSINESS_NAME}`,
  description:
    "Read the Privacy Policy for Perfect Appliance Repair (https://www.perfectappliancerepair.in/). Learn what information is collected through calls, WhatsApp, email, or enquiry forms and how to request data assistance.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
};

const lastUpdated = "December 5, 2026";

export default function PrivacyPolicyPage() {
  const whatsappHref = buildWhatsAppHref("Privacy Policy question");

  const sections = [
    { id: "introduction", label: "Introduction" },
    { id: "information-we-collect", label: "Information We Collect" },
    { id: "personal-information", label: "Personal Information" },
    { id: "how-we-use-information", label: "How We Use Information" },
    { id: "contact-enquiries", label: "Contact & Enquiries" },
    { id: "cookies-analytics", label: "Cookies & Analytics" },
    { id: "third-party-sharing", label: "Third-Party Sharing" },
    { id: "data-security", label: "Data Security" },
    { id: "data-retention", label: "Data Retention" },
    { id: "user-rights", label: "Your Rights & Deletion" },
    { id: "childrens-privacy", label: "Children's Privacy" },
    { id: "changes", label: "Policy Changes" },
    { id: "contact-information", label: "Contact Information" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-orange-500 selection:text-white">
      <Navbar />

      <main className="flex-1">
        <PageHeaderBanner
          badge="Customer Privacy & Data Handling"
          titlePrefix="Privacy"
          titleAccent="Policy"
          description={`How ${BUSINESS_NAME} handles personal details shared when you browse ${SITE_URL}/ or contact us for doorstep washing machine repair enquiries.`}
          metaText={`Last Updated: ${lastUpdated}`}
        />

        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Quick Navigation */}
            <nav
              aria-label="Privacy Policy Sections"
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8"
            >
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
                Quick Navigation
              </h2>
              <div className="flex flex-wrap gap-2">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-orange-50 hover:text-orange-600 border border-slate-200/80 hover:border-orange-200 px-3 py-1.5 rounded-xl transition-colors"
                  >
                    {section.label}
                  </a>
                ))}
              </div>
            </nav>

            <div className="space-y-6">
              {/* 1. Introduction */}
              <article
                id="introduction"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-600 shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    1. Introduction
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    This Privacy Policy explains how <strong>{BUSINESS_NAME}</strong>, an independent individual doorstep washing machine repair service provider, collects, uses, and handles information when you visit{" "}
                    <a
                      href={`${SITE_URL}/`}
                      className="text-orange-600 hover:text-orange-700 font-semibold underline underline-offset-2 break-all"
                    >
                      {SITE_URL}/
                    </a>{" "}
                    or contact us for washing machine repair enquiries in {SERVICE_AREA_LABEL.toLowerCase()}.
                  </p>
                  <p>
                    By using our website or sharing your details via phone call, WhatsApp, email, or our enquiry form, you acknowledge the practices described in this Privacy Policy.
                  </p>
                </div>
              </article>

              {/* 2. Information We Collect */}
              <article
                id="information-we-collect"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 shrink-0">
                    <Database className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    2. Information We Collect
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    We request only the information reasonably needed to respond to your enquiry, check locality availability, and arrange a doorstep washing machine visit. Depending on how you contact us, this includes:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <strong>Information you provide directly</strong> when calling us, messaging us on WhatsApp, sending an email, or completing the enquiry helper on our Contact Us page.
                    </li>
                    <li>
                      <strong>Basic technical and connection data</strong> automatically processed by hosting servers and browsers when accessing our website over HTTPS (such as IP address, browser type, device type, pages viewed, and timestamps).
                    </li>
                  </ul>
                </div>
              </article>

              {/* 3. Personal Information */}
              <article
                id="personal-information"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    3. Personal Information Collected
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    When you reach out to enquire about or schedule a washing machine repair visit, we may ask for:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">Name</h3>
                      <p className="text-xs sm:text-sm text-slate-600">
                        To address you properly and identify your service enquiry.
                      </p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">Phone Number</h3>
                      <p className="text-xs sm:text-sm text-slate-600">
                        To respond to your enquiry, confirm appointment timing, and coordinate doorstep arrival.
                      </p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">Location / Service Address</h3>
                      <p className="text-xs sm:text-sm text-slate-600">
                        Your sector or home address in selected areas of Navi Mumbai to confirm service coverage and visit your home.
                      </p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">Washing Machine Details</h3>
                      <p className="text-xs sm:text-sm text-slate-600">
                        Machine type (front load, top load, fully automatic, or semi-automatic), brand, and problem description to prepare inspection tools.
                      </p>
                    </div>
                  </div>
                </div>
              </article>

              {/* 4. How We Use Customer Information */}
              <article
                id="how-we-use-information"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    4. How We Use Customer Information
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    Information you share through calls, WhatsApp, email, or our Contact Us enquiry form is used to:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Respond to your questions and confirm whether your Navi Mumbai locality is covered.</li>
                    <li>Schedule and carry out the requested doorstep washing machine inspection or repair.</li>
                    <li>Assess the reported washing machine symptom before visiting.</li>
                    <li>Communicate appointment updates or follow-up information directly related to your repair.</li>
                    <li>Maintain basic personal service notes and operate our website reliably.</li>
                  </ul>
                </div>
              </article>

              {/* 5. Contact And Service Enquiries */}
              <article
                id="contact-enquiries"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    5. Contact Forms, Phone Calls &amp; WhatsApp
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    Our website offers direct telephone (<code className="text-xs sm:text-sm bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">tel:</code>), WhatsApp (<code className="text-xs sm:text-sm bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">wa.me</code>), and email (<code className="text-xs sm:text-sm bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">mailto:</code>) links. The enquiry form on our Contact Us page prepares your message in your browser and launches WhatsApp or your email app so you can send it directly—it does not store form submissions in a separate website database.
                  </p>
                  <p>
                    Details you share via calls, WhatsApp, or email are used only to respond to your enquiry and coordinate your washing machine service request. We do not collect sensitive financial credentials, government ID numbers, or unrelated personal data on our website.
                  </p>
                </div>
              </article>

              {/* 6. Cookies And Website Analytics */}
              <article
                id="cookies-analytics"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 shrink-0">
                    <Cookie className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    6. Cookies And Website Tags
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    We aim to be transparent about scripts present in our website code:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <strong>Google Tag Manager:</strong> Our website includes Google Tag Manager (container ID <code className="text-xs sm:text-sm bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">GTM-54PSLJJZ</code>) to load and manage site tags configured by the website owner.
                    </li>
                    <li>
                      <strong>No Direct Analytics or Ad Pixels Hardcoded in Site Source:</strong> We do not directly embed <code className="text-xs sm:text-sm bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">gtag.js</code> or social media tracking pixels in our application source code.
                    </li>
                    <li>
                      <strong>Browser Controls:</strong> You can manage, restrict, or clear cookies through your browser settings at any time. Blocking cookies will not prevent you from browsing our website or contacting us directly.
                    </li>
                  </ul>
                </div>
              </article>

              {/* 7. Third-Party Services And Data Sharing */}
              <article
                id="third-party-sharing"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 shrink-0">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    7. Third-Party Services And Data Sharing
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    We do <strong>not</strong> sell, rent, or trade your personal information to lead brokers, marketing agencies, or third parties. Information is only handled by:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <strong>The Independent Service Provider:</strong> Your contact details, locality, and washing machine issue are used directly by {BUSINESS_NAME} to carry out your requested doorstep visit.
                    </li>
                    <li>
                      <strong>Communication Providers You Use:</strong> When you call, message on WhatsApp (<code className="text-xs sm:text-sm bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">wa.me</code>), or send an email, those messages pass through your telecom operator, WhatsApp, or email provider under their respective privacy policies.
                    </li>
                    <li>
                      <strong>Hosting &amp; Tag Delivery:</strong> Standard HTTPS hosting infrastructure and Google Tag Manager (<code className="text-xs sm:text-sm bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">googletagmanager.com</code>).
                    </li>
                    <li>
                      <strong>Legal Obligations:</strong> When disclosure is required by applicable law or valid legal process.
                    </li>
                  </ul>
                </div>
              </article>

              {/* 8. Data Security */}
              <article
                id="data-security"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    8. Data Security
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    Our website is served over encrypted HTTPS connections. Access to customer call logs, WhatsApp messages, emails, and service notes is restricted to the independent service provider handling your enquiry.
                  </p>
                  <p>
                    Because no electronic transmission or messaging platform is completely immune from risk, please avoid sharing sensitive financial or unrelated personal details when contacting us.
                  </p>
                </div>
              </article>

              {/* 9. Data Retention */}
              <article
                id="data-retention"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    9. Data Retention
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    We keep customer enquiry and service contact details only as long as reasonably needed to reply to your enquiry, complete the requested washing machine visit, handle follow-up service questions, and maintain basic service records.
                  </p>
                </div>
              </article>

              {/* 10. User Rights And Data Deletion Requests */}
              <article
                id="user-rights"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-600 shrink-0">
                    <Trash2 className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    10. Your Data Assistance &amp; Deletion Requests
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    You may contact us at any time to ask what contact or enquiry information we hold from your interaction with us, or to request correction or deletion of your name, phone number, address, or enquiry messages from our records.
                  </p>
                  <p>
                    To submit a data question, correction, or deletion request, email{" "}
                    <a
                      href={EMAIL_HREF}
                      className="text-orange-600 hover:text-orange-700 font-semibold underline underline-offset-2 break-all"
                    >
                      {EMAIL}
                    </a>{" "}
                    or call/WhatsApp{" "}
                    <a
                      href={PHONE_HREF}
                      className="text-orange-600 hover:text-orange-700 font-semibold underline underline-offset-2 whitespace-nowrap"
                    >
                      {PHONE_DISPLAY}
                    </a>
                    .
                  </p>
                </div>
              </article>

              {/* 11. Children's Privacy */}
              <article
                id="childrens-privacy"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-600 shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    11. Children&apos;s Privacy
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    Our washing machine repair service and website are intended for adults and household decision-makers arranging home repairs. We do not knowingly collect personal information from children. If you believe a child has shared personal details with us, please contact us so we can delete them.
                  </p>
                </div>
              </article>

              {/* 12. Changes To This Privacy Policy */}
              <article
                id="changes"
                className="scroll-mt-28 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-200/80 border border-slate-300 flex items-center justify-center text-slate-700 shrink-0">
                    <RefreshCw className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    12. Changes To This Privacy Policy
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
                  <p>
                    We may update this Privacy Policy from time to time to reflect updates to our website or service practices. Any changes will appear on this page with an updated &ldquo;Last Updated&rdquo; date.
                  </p>
                </div>
              </article>

              {/* 13. Contact Information */}
              <article
                id="contact-information"
                className="scroll-mt-28 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-lg p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                    13. Contact Information
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  For any privacy-related questions or requests regarding your information, please reach {BUSINESS_NAME} via:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={PHONE_HREF}
                    className="flex items-center gap-3 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-2xl p-4 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Phone</p>
                      <p className="font-bold text-white text-sm sm:text-base">
                        {PHONE_DISPLAY}
                      </p>
                    </div>
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-2xl p-4 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">WhatsApp</p>
                      <p className="font-bold text-white text-sm sm:text-base">
                        {PHONE_DISPLAY}
                      </p>
                    </div>
                  </a>

                  <a
                    href={EMAIL_HREF}
                    className="flex items-center gap-3 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-2xl p-4 transition-colors sm:col-span-2"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="font-bold text-white text-sm sm:text-base break-all">
                        {EMAIL}
                      </p>
                    </div>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-slate-400 border-t border-slate-800">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-400 shrink-0" />
                    Service Area: {SERVICE_AREA_LABEL}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-orange-400 shrink-0" />
                    {AVAILABILITY_LABEL}
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyBottomBar />
    </div>
  );
}
