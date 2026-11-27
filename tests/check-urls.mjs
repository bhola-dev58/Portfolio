/**
 * Live URL route verifier for the Portfolio dev/preview/production server.
 * Usage:
 *   npm run test:urls
 *   npm run test:urls -- http://localhost:8082
 *   npm run test:urls -- https://bhola-yadav.vercel.app
 */

const baseUrl = (process.argv[2] || process.env.PORTFOLIO_URL || "http://localhost:8082").replace(/\/+$/, "");

const routes = [
  "/",
  "/about",
  "/internship",
  "/projects",
  "/my-work",
  "/my-work/brain-tumor-xai",
  "/my-work/trustmoss",
  "/my-work/smart-coach-lms",
  "/my-work/developer-portfolio",
  "/my-work/caremate-ai",
  "/my-work/jlivechats",
  "/contact",
  "/admin/login",
];

async function verifyUrls() {
  console.log(`\nChecking live portfolio routes at: ${baseUrl}\n`);
  let passed = 0;
  let failed = 0;

  for (const route of routes) {
    const fullUrl = `${baseUrl}${route}`;
    try {
      const res = await fetch(fullUrl);
      if (res.ok) {
        console.log(`  PASS  ${res.status}  ${fullUrl}`);
        passed++;
      } else {
        console.error(`  FAIL  ${res.status}  ${fullUrl}`);
        failed++;
      }
    } catch (err) {
      console.error(`  FAIL  ERR  ${fullUrl} -> ${err.message}`);
      failed++;
    }
  }

  console.log(`\nSummary: ${passed} passed, ${failed} failed (total ${routes.length} routes)\n`);
  if (failed > 0) {
    process.exit(1);
  }
}

verifyUrls();
