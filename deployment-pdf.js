const deploymentPdfName = "p485-i-rev9.pdf";
const deploymentPdfParts = [
  {
    "file": "p485-i-rev9.pdf.part1",
    "bytes": 20971520
  },
  {
    "file": "p485-i-rev9.pdf.part2",
    "bytes": 14711581
  }
];
const deploymentPdfDigest = "751c1340d99e3877899e63a96ae43959ab9bf505439046d9a669cd6878606490";

async function loadDeploymentPdf(url) {
  const original = new URL(url);
  const cache = await caches.open('ls-publications-v121');
  const stored = await cache.match(original.href);
  if (stored) return stored;
  const chunks = await Promise.all(deploymentPdfParts.map(async part => {
    const response = await fetch(new URL(part.file, original));
    if (!response.ok) throw Error('Publication part unavailable. Try again online.');
    const buffer = await response.arrayBuffer();
    if (buffer.byteLength !== part.bytes) throw Error('Publication part is incomplete.');
    return buffer;
  }));
  const blob = new Blob(chunks, {type:'application/pdf'});
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()));
  const digest = Array.from(hash, value => value.toString(16).padStart(2, '0')).join('');
  if (digest !== deploymentPdfDigest) throw Error('Publication integrity check failed.');
  return new Response(blob, {headers:{'Content-Type':'application/pdf','Content-Length':String(blob.size)}});
}
