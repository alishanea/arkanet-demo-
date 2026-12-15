import type { Metadata } from "next";
import type { ReactNode } from "react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== "crm") return {};

  return {
    title: "CRM Implementation & Integration | Arkanet Technologies",
    description: "CRM setup, automation, data migration, and integrations for Salesforce, HubSpot, Microsoft Dynamics 365, and Zoho CRM.",
    alternates: { canonical: "/capabilities/crm" },
  };
}

export default function CapabilityLayout({ children }: { children: ReactNode }) {
  return children;
}
