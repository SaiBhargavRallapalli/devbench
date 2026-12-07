// OpenNext/Workers assessment stub for @sparticuz/chromium.
const unsupported = (): never => {
  throw new Error("@sparticuz/chromium is not available on Cloudflare Workers");
};
export default { executablePath: unsupported, args: [] as string[] };
