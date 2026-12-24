// Copyright (c) 2026 DevBench contributors. MIT License.
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_PRIVACY_EMAIL } from "@/lib/site-config";

export default function PrivacyPolicyPage() {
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
        <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: December 2026
        </p>
        <div className="mt-6 space-y-6 text-muted-foreground leading-relaxed">
          <p>
            This policy covers the DevBench website (devbench.co.in) and the
            SheetsUI Android app. Both are published by Sai Bhargav Rallapalli,
            an independent developer. The short version: what you put into a
            tool stays with you.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            1. The website
          </h2>
          <p>
            DevBench is a set of free browser tools. There are no accounts and
            no signup, and we do not ask for your name, email address, or phone
            number to use a tool.
          </p>
          <p>
            The tools run in your browser. Text you paste, files you open, and
            the options you choose are handled by JavaScript in your own tab.
            We do not receive that input and we do not store it.
          </p>
          <p>
            A few features need the network to work at all. These are the only
            times tool input leaves your browser:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-sm">
            <li>
              <strong className="text-foreground">API Tester</strong> — your
              request goes through a proxy so it can reach the API you are
              testing.
            </li>
            <li>
              <strong className="text-foreground">Webhook Simulator</strong> —
              the payload is sent to the URL you enter.
            </li>
            <li>
              <strong className="text-foreground">Notebook → PDF</strong> — the
              file you upload is converted on our server and is not kept after
              the PDF comes back.
            </li>
            <li>
              <strong className="text-foreground">Go playground</strong> — your
              code is sent to Google&apos;s go.dev playground to compile.
            </li>
          </ul>
          <p>
            When a page is served, our hosting provider keeps ordinary request
            logs: IP address, the page requested, the time, and the browser
            type. We use them to keep the site up and to spot abuse. We do not
            build profiles from them.
          </p>
          <p>
            Your browser may store a few settings for us, such as your theme
            and your cookie choice. Those stay on your device and go away when
            you clear your browser data.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            2. Cookies and advertising
          </h2>
          <p>
            We do not set tracking cookies of our own. Ads on DevBench are
            served by Google AdSense, and Google and its partners may set
            cookies or use device identifiers to show and measure those ads.
            Those cookies belong to Google, and Google&apos;s own privacy policy
            governs them.
          </p>
          <p>
            Google&apos;s consent signals start as denied, so no advertising or
            analytics cookies are set until you choose Accept in the consent
            banner. You can change that choice at any time with{" "}
            <strong className="text-foreground">Cookie settings</strong> in the
            footer.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            3. The SheetsUI Android app
          </h2>
          <p>
            SheetsUI keeps the sheets you create and its own settings on your
            device. There is no account to sign in to, and the sheets you make
            are not sent to us. Removing the app removes its data from your
            device, apart from anything your device backup keeps.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            4. Children
          </h2>
          <p>
            DevBench and SheetsUI are not directed at children under 13, and we
            do not knowingly collect information from them.
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            5. Changes to this policy
          </h2>
          <p>
            If this policy changes, the date at the top changes with it. A
            change that affects what we do with your data will be noted in the
            site{" "}
            <Link href="/changelog" className="text-accent hover:underline">
              changelog
            </Link>
            .
          </p>

          <h2 className="text-lg font-semibold text-foreground pt-2">
            6. Contact
          </h2>
          <p>
            Questions about this policy or about your data:{" "}
            <a
              href={`mailto:${SITE_PRIVACY_EMAIL}`}
              className="text-accent hover:underline"
            >
              {SITE_PRIVACY_EMAIL}
            </a>
            . You can also use the{" "}
            <Link href="/contact" className="text-accent hover:underline">
              contact page
            </Link>
            .
          </p>
          <p className="text-sm">
            For a tool-by-tool breakdown of how data moves on the website, see
            the longer notes on the{" "}
            <Link href="/privacy" className="text-accent hover:underline">
              technical privacy page
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
