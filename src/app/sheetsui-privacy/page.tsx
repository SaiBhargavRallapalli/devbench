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
            SheetsUI is an Android app for updating your spreadsheets. It is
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
            <li>You sign in with a Google account to use the app.</li>
            <li>
              The app reads and writes your Google Sheets, Drive files and Forms
              on your behalf, through Google&apos;s own APIs.
            </li>
            <li>
              It keeps a copy of your spreadsheet data on your device so it
              works offline, and syncs in the background.
            </li>
            <li>
              We do not run a server that receives your data: Google&apos;s APIs
              are the only destination.
            </li>
            <li>
              No ads, no analytics, no crash reporting, no in-app purchases.
            </li>
          </ul>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            1. Signing in
          </h2>
          <p>
            SheetsUI uses Google Sign-In. You pick a Google account and grant
            the app access; without that the app cannot do its job. Sign-in is
            handled by Google, so the app never sees your Google password.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            2. What the app does with your Google data
          </h2>
          <p>
            With the access you grant, SheetsUI uses Google&apos;s Drive, Sheets
            and Forms APIs to read the spreadsheets you open, write the changes
            you make back to those files, and list the files you can choose
            from. All of that happens between the app and Google. We do not
            operate a server in between, and we do not receive copies of your
            files or your account details.
          </p>
          <p>
            SheetsUI&apos;s use of information received from Google APIs adheres
            to the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            3. What is stored on your device
          </h2>
          <p>
            The app keeps a local cache of your spreadsheet data and file
            details in its own private storage, so it opens quickly and works
            without a connection. It also keeps your app settings and which
            account you signed in with. A background sync brings that cache up
            to date when you are online.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            4. What the app does not do
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-sm">
            <li>No advertising, no analytics, no crash reporting.</li>
            <li>No in-app purchases and no subscriptions.</li>
            <li>
              No selling or renting of personal data, and no server of ours
              holding your spreadsheets.
            </li>
          </ul>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            5. Permissions
          </h2>
          <p>
            Android shows you these, and you can refuse any of them. The feature
            that needs one stops working; the rest of the app keeps working.
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>
              <strong className="text-foreground">Camera</strong> — scan a
              barcode, or recognise text and put it into a cell.
            </li>
            <li>
              <strong className="text-foreground">Microphone</strong> — the
              &ldquo;Add via voice&rdquo; entry.
            </li>
            <li>
              <strong className="text-foreground">Files and storage</strong> —
              open the spreadsheet files you pick and save what you export.
            </li>
            <li>
              <strong className="text-foreground">Biometric unlock</strong> —
              lock the app behind your fingerprint or face. Android does the
              check and the app is told only whether it succeeded.
            </li>
          </ul>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            6. Deleting your data
          </h2>
          <p>
            Sign out in the app to remove the signed-in account from the device.
            Clear the app&apos;s data in Android settings, or uninstall the app,
            to remove the local cache. To revoke the app&apos;s access to your
            Google account, remove it at{" "}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              your Google account permissions
            </a>
            . Your spreadsheets stay in your Google account, and you delete
            those in Drive or Sheets.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            7. Children
          </h2>
          <p>
            SheetsUI is not directed at children under 13, and we do not
            knowingly collect information from them.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            8. Changes to this policy
          </h2>
          <p>
            If this policy changes, the date at the top changes with it. If a
            future version of the app starts collecting or sending anything new,
            this page will say so before that version ships.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            9. Contact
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
