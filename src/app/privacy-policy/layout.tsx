import type { Metadata } from "next";
import { socialMetadata, SITE_URL } from "@/lib/social-metadata";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/breadcrumb-schema";

const title = "Privacy Policy";
const description =
  "DevBench and SheetsUI privacy policy — no accounts, tools run in your browser, what Google AdSense cookies do, and where app data lives.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  ...socialMetadata({ title, description, canonicalPath: "/privacy-policy" }),
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Privacy Policy", path: "/privacy-policy" }])} />
      {children}
    </>
  );
}
