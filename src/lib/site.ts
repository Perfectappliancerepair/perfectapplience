export const SITE_URL = "https://www.perfectappliancerepair.in";

export const BUSINESS_NAME = "Perfect Appliance Repair";
export const BUSINESS_TAGLINE = "Independent Doorstep Washing Machine Repair";
export const SERVICE_AREA_LABEL = "Selected Areas of Navi Mumbai";
export const BUSINESS_MODEL_NOTE =
  "Independent individual doorstep home-service provider (no commercial walk-in office).";
export const NON_AFFILIATION_NOTICE =
  "Independent service provider. Not affiliated with, sponsored by, or an authorized service center for any appliance manufacturer.";

export const PHONE_DISPLAY = "+91 63882 39273";
export const PHONE_E164 = "+916388239273";
export const PHONE_HREF = `tel:${PHONE_E164}`;
export const EMAIL = "perfectappliancerepair.in@gmail.com";
export const EMAIL_HREF = `mailto:${EMAIL}`;

export const AVAILABILITY_LABEL = "Doorstep Visits by Appointment";

export function buildWhatsAppHref(serviceName?: string): string {
  const message = serviceName
    ? `Hi Perfect Appliance Repair, I would like to enquire about ${serviceName} in Navi Mumbai.`
    : "Hi Perfect Appliance Repair, I would like to enquire about washing machine repair service in Navi Mumbai.";
  return `https://wa.me/916388239273?text=${encodeURIComponent(message)}`;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Washing Machine Repair", href: "/washing-machine-repair" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact-us" },
];

export const FOOTER_SERVICE_LINKS: NavLinkItem[] = [
  { label: "Washing Machine Repair", href: "/washing-machine-repair" },
  { label: "Front Load Repair", href: "/front-load-washing-machine-repair" },
  { label: "Top Load Repair", href: "/top-load-washing-machine-repair" },
  {
    label: "Fully & Semi Automatic Repair",
    href: "/fully-automatic-semi-automatic-washing-machine-repair",
  },
];

export const FOOTER_INFO_LINKS: NavLinkItem[] = [
  { label: "About Us", href: "/about-us" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact-us" },
];

export const FOOTER_POLICY_LINKS: NavLinkItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cancellation & Refund Policy", href: "/cancellation-refund-policy" },
];
