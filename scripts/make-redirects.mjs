/**
 * Static meta-refresh redirect pages for legacy URLs:
 *   /projects/<OldName>.html  → /projects/<slug>/   (and CS0502.html → course site)
 *   /about.html, /team.html, /gallery.html → /about/, /team/, /gallery/
 * Run manually via: node scripts/make-redirects.mjs (outputs into public/, which is copied to dist/).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const pub = path.join(root, 'public');

const redirects = {
  'projects/LeDet.html': '/projects/ledet/',
  'projects/CLEMENS.html': '/projects/clemens/',
  'projects/PAGS.html': '/projects/pags/',
  'projects/FS_DVS.html': '/projects/fsdvs/',
  'projects/SkinSight.html': '/projects/skinsight/',
  'projects/PACT.html': '/projects/brainpact/',
  'projects/Gigapixel.html': '/projects/unstructuredcam/',
  'projects/3MTI.html': '/projects/3m-ti/',
  'projects/BeyondFusion.html': '/projects/beyondfusion/',
  'projects/Engram_E2VID.html': '/projects/engram-e2vid/',
  'projects/ShareVerse.html': '/projects/shareverse/',
  'projects/DMDiff.html': '/projects/dmdiff/',
  'projects/DANTE.html': '/projects/dante/',
  'projects/LUCID.html': '/projects/lucid/',
  'projects/CS0502.html': 'https://yuanxy92.github.io/sjtu-cs0502-vibe-coding/',
  'about.html': '/about/',
  'team.html': '/team/',
  'gallery.html': '/gallery/',
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
for (const [from, to] of Object.entries(redirects)) {
  const dest = to.startsWith('http') ? to : to;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${esc(dest)}">
<meta http-equiv="refresh" content="0; url=${esc(dest)}">
<script>location.replace(${JSON.stringify(dest)} + location.hash);</script>
</head>
<body style="font-family:system-ui,sans-serif;padding:2rem">
<p>This page has moved to <a href="${esc(dest)}">${esc(dest)}</a>.</p>
</body>
</html>
`;
  const out = path.join(pub, from);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html, 'utf8');
  console.log('redirect', from, '→', to);
}
