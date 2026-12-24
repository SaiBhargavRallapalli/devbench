// Copyright (c) 2026 DevBench contributors. MIT License.
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_PRIVACY_EMAIL } from "@/lib/site-config";

export default function SheetsUiPrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto flex-1 w-full max-w-2xl px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">
          SheetsUI Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: December 2026
        </p>
        <div className="mt-6 space-y-6 text-muted-foreground leading-relaxed">
          <p>
            SheetsUI is an Android app for updating Excel sheet data. It is
            published by Sai Bhargav Rallapalli, an independent developer. This
            policy covers the app only. The DevBench website has its own policy
            at{" "}
            <Link href="/privacy-policy" className="text-accent hover:underline">
              /privacy-policy
            </Link>
            .
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            The short version
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-sm">
            <li>There is no account and no signup.</li>
            <li>
              The sheets you open or create stay on your device. We do not
              receive them.
            </li>
            <li>We do not sell or rent personal data.</li>
          </ul>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            1. What the app stores
          </h2>
          <p>
            SheetsUI keeps the sheets you open or create, and the app&apos;s own
            settings, in the app&apos;s storage on your device. That data is not
            uploaded to us, and we have no server that holds it. Removing the
            app removes its data from your device, apart from anything your
            device backup keeps.
          </p>
          <p>
            If you open a file from another app or save an export, that copy
            lives wherever you chose to put it, under that app&apos;s or your
            own storage rules rather than ours.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            2. Permissions the app declares
          </h2>
          <p>
            Android shows you these permissions, and you can refuse any of them;
            the app just cannot use the feature that needs one if you do. Here
            is what each is for:
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>
              <strong className="text-foreground">Camera</strong> — lets the app
              take a photo when you choose to use the camera inside it. The
              photo is handled on your device.
            </li>
            <li>
              <strong className="text-foreground">Microphone</strong> — lets the
              app record audio when you choose to use a feature that needs it.
              The recording is handled on your device.
            </li>
            <li>
              <strong className="text-foreground">Files and storage</strong> —
              lets the app open the spreadsheet files you pick and save the
              files you export.
            </li>
            <li>
              <strong className="text-foreground">Biometric unlock</strong> —
              lets you lock the app behind your fingerprint or face. The check
              is done by Android; the app is told only whether it succeeded, and
              never sees your biometric data.
            </li>
          </ul>
          <p>
            Refusing a permission does not stop you using the rest of the app.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            3. What we do not do
          </h2>
          <p>
            We do not ask for your name, email address, or phone number to use
            the app. We do not run a service that your sheets pass through. We
            do not sell or rent personal data.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            4. Children
          </h2>
          <p>
            SheetsUI is not directed at children under 13, and we do not
            knowingly collect information from them.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            5. Changes to this policy
          </h2>
          <p>
            If this policy changes, the date at the top changes with it. If a
            future version of the app starts sending data anywhere, this page
            will say so before that version ships.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            6. Contact
          </h2>
          <p>
            Questions about this policy or about the app:{" "}
            <a
              href={`mailto:${SITE_PRIVACY_EMAIL}`}
              className="text-accent hover:underline"
            >
              {SITE_PRIVACY_EMAIL}
            </a>
            . You can also use the DevBench{" "}
            <Link href="/contact" className="text-accent hover:underline">
              contact page
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
