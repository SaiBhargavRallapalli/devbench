/**
 * Resolve A + AAAA records via Cloudflare's DNS-over-HTTPS endpoint.
 * Runtime-neutral (undici's custom `lookup` connector is not available on
 * Workers); Workers egress cannot reach private ranges at the network layer,
 * so the pre-flight check plus platform isolation keeps SSRF blocked.
 */
export async function lookupPublicIps(
  hostname: string,
): Promise<Array<{ address: string; family: number }>> {
  const records: Array<{ address: string; family: number }> = [];
  for (const type of ["A", "AAAA"] as const) {
    const res = await fetch(
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(hostname)}&type=${type}`,
      { headers: { accept: "application/dns-json" } },
    );
    if (!res.ok) continue;
    const data = (await res.json()) as { Answer?: Array<{ data: string; type: number }> };
    for (const answer of data.Answer ?? []) {
      if (answer.type === 1) records.push({ address: answer.data, family: 4 });
      if (answer.type === 28) records.push({ address: answer.data, family: 6 });
    }
  }
  return records;
}
