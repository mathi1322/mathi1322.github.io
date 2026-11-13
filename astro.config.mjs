import { defineConfig } from 'astro/config';
import { readFile } from 'node:fs/promises';

const RESUME_PDF = 'Mathivanan-S-Resume.pdf';

// The resume PDF is printed into dist/ by `npm run build` (scripts/resume-pdf.mjs), so it
// doesn't exist under `npm run dev`. Serve the last built copy in dev instead of the 404 page,
// which the browser would otherwise save as an .html "PDF".
const devResumePdf = {
  name: 'dev-resume-pdf',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (!req.url?.split('?')[0].endsWith(`/${RESUME_PDF}`)) return next();
      try {
        const pdf = await readFile(new URL(`./dist/${RESUME_PDF}`, import.meta.url));
        res.writeHead(200, { 'content-type': 'application/pdf' });
        res.end(pdf);
      } catch {
        res.writeHead(404, { 'content-type': 'text/plain' });
        res.end('Resume PDF not built yet. Run `npm run build` once, then reload.');
      }
    });
  },
};

// Served by GitHub Pages from the mathi1322/mathi1322.github.io repo, at the root.
export default defineConfig({
  site: 'https://mathi1322.github.io',
  // Old project URLs, kept working after the products were renamed.
  redirects: {
    '/projects/ocr-billing': '/projects/billcheck/',
    '/projects/exam-answer-checker': '/projects/scorecheck/',
  },
  vite: { plugins: [devResumePdf] },
});
