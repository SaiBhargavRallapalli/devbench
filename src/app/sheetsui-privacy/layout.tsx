import type { Metadata } from "next";
import { socialMetadata, SITE_URL } from "@/lib/social-metadata";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/breadcrumb-schema";

const title = "SheetsUI Privacy Policy";
const description =
  "SheetsUI Android privacy policy: Google sign-in; reads and writes your Sheets, Drive and Forms files; local cache and background sync; camera for barcode/OCR, mic for voice entry; no ads or analytics; how to delete your data.";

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
