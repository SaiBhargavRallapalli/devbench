// OpenNext/Workers assessment stub: Chromium cannot run inside a Cloudflare
// Worker, so puppeteer-core is aliased to this stub during the opennext build.
const unsupported = (): never => {
  throw new Error("puppeteer-core is not available on Cloudflare Workers");
};
export default { launch: unsupported, connect: unsupported };
