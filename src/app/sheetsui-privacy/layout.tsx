import type { Metadata } from "next";
import { socialMetadata, SITE_URL } from "@/lib/social-metadata";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/breadcrumb-schema";

const title = "SheetsUI Privacy Policy";
const description =
  "SheetsUI Android app privacy policy — data stays on your device, no account, what each permission is for, and how to get in touch.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/sheetsui-privacy` },
  ...socialMetadata({ title, description, canonicalPath: "/sheetsui-privacy" }),
};

export default function SheetsUiPrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "SheetsUI Privacy Policy", path: "/sheetsui-privacy" }])} />
      {children}
    </>
  );
}
