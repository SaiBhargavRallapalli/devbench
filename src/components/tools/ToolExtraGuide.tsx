import { TOOL_EXTRA_CONTENT } from "@/lib/tool-extra-content";

const prose = "text-sm text-muted-foreground leading-relaxed";
const h2 = "text-base font-semibold text-foreground mt-6 mb-2";
const ul = "list-disc list-inside space-y-1.5 text-sm text-muted-foreground";
const ol = "list-decimal list-inside space-y-1.5 text-sm text-muted-foreground";
const pre =
  "bg-muted rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-2 whitespace-pre text-foreground";

export default function ToolExtraGuide({ slug }: { slug: string }) {
  const extra = TOOL_EXTRA_CONTENT[slug];
  if (!extra) return null;
  return (
    <section
      id="tool-walkthrough"
      aria-label="Walkthrough and examples"
      className="max-w-6xl mx-auto px-4 pb-4 w-full border-t border-border pt-8 mt-2 space-y-3"
    >
      <h2 className={h2}>How to use it</h2>
      <ol className={ol}>
        {extra.howTo.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <h2 className={h2}>Worked example</h2>
      <p className={prose}>Input:</p>
      <pre className={pre}>{extra.example.input}</pre>
      <p className={prose}>Output:</p>
      <pre className={pre}>{extra.example.output}</pre>
      <p className={prose}>{extra.example.caption}</p>
      <h2 className={h2}>Things to know</h2>
      <ul className={ul}>
        {extra.notes.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </section>
  );
}
