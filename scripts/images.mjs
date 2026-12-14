import { writeFile, access, mkdir } from "node:fs/promises";
const up = "https://ejobsnp.com/wp-content/uploads/";
const files = {
  "about-1.jpg": "2026/06/28b663b21e280c1ef8f8a87d4ea7c678.jpg",
  "about-2.jpg": "2026/06/4d31faa81d703c570c1341c7166e7c43.jpg",
  "about-3.jpg": "2026/06/699a058e4b9cceaf75daba99d42eb9ac.jpg",
  "services-hero.png": "2026/06/image-removebg-preview-3.png",
  "recruitment.png": "2026/06/Screenshot-2026-06-29-172042.png",
  "logo.png": "elementor/thumbs/Logo-Upscaling-1-1-rswfy4lsec2vi9fvm5ky6gdk7ecoyntf128hvr5sxs.png",
  "footer-logo.png": "2025/07/WhatsApp_Image_2025-07-10_at_1.24.06_PM-removebg-preview.png",
  "hero-1.jpg": "2026/07/pexels-tima-miroshnichenko-5439455-scaled.jpg",
  "hero-2.jpg": "2026/07/pexels-kampus-8204317-scaled.jpg",
  "services.png": "2026/07/50K-3-1024x1024.png",
  "why.jpg": "2026/07/pexels-artempodrez-8518624-683x1024.jpg",
  "p1.webp": "2026/07/aesn-lpgo.webp",
  "p2.png": "2026/07/AESN_Care_Logo.png",
  "p3.png": "2026/07/MEL_logo-removebg-preview.png",
  "p4.png": "2026/07/image-removebg-preview-1.png",
  "p5.png": "2026/07/image-removebg-preview-2.png",
  "blog-1.png": "2026/10/Xero-Certification-300x169.png",
  "blog-2.png": "2026/10/Accounting-Jobs-in-Nepal-2026-300x169.png",
  "blog-3.png": "2026/10/Outsourced-bookkeeping-services-300x169.png",
};
await mkdir("public/images", { recursive: true });
for (const [name, path] of Object.entries(files)) {
  const out = `public/images/${name}`;
  try { await access(out); continue; } catch {}
  const res = await fetch(up + path);
  if (res.ok) await writeFile(out, Buffer.from(await res.arrayBuffer()));
  else console.warn("Failed:", name, res.status);
}
