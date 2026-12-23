import type { Metadata } from "next";
import { SITE_CONFIG } from "@/src/constants/seo";

export const metadata: Metadata = {
  title: "Healthcare Systems - Medical Billing Services",
  description:
    "Explore billing responsibilities across locations, from eligibility checks to denial follow-up and reporting. Request a consultation with MedocBills.",
  alternates: { canonical: `${SITE_CONFIG.url}/clients` },
  openGraph: {
    title: "Healthcare Systems - Medical Billing Services | MedocBills",
    description:
      "Explore billing responsibilities across locations, from eligibility checks to denial follow-up and reporting. Request a consultation with MedocBills.",
    url: `${SITE_CONFIG.url}/clients`,
    type: "website",
    images: [{ url: SITE_CONFIG.ogImage, alt: "MedocBills - Healthcare Systems" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Healthcare Systems - Medical Billing Services | MedocBills",
    description: "Explore billing responsibilities across locations, from eligibility checks to denial follow-up and reporting. Request a consultation with MedocBills.",
    images: [SITE_CONFIG.ogImage],
  },
};

export default function ClientsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
