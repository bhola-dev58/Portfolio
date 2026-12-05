import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const readSrc = (relPath) => fs.readFileSync(path.join(ROOT, relPath), "utf8");

describe("Portfolio Core Integrity & URL Route Checks", () => {
  const readProjectModules = () => {
    const dir = path.join(ROOT, "src/data/projects");
    if (!fs.existsSync(dir)) return "";
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".ts"))
      .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
      .join("\n");
  };

  it("resolves all imported binary assets (profile photo, resume PDF, 10 certificates)", () => {
    const initialData = readSrc("src/lib/initialData.ts");
    const projectModules = readProjectModules();
    const hero = readSrc("src/components/Hero.tsx");
    const combined = `${initialData}\n${projectModules}\n${hero}`;

    const importRegex = /from\s+["']@\/assets\/([^"']+)["']/g;
    const matches = [...combined.matchAll(importRegex)];
    assert.ok(matches.length >= 12, `Expected >= 12 bundled asset imports, found ${matches.length}`);

    for (const [, relAsset] of matches) {
      const fullPath = path.join(ROOT, "src/assets", relAsset);
      assert.ok(fs.existsSync(fullPath), `Missing asset file: ${fullPath}`);
      const stat = fs.statSync(fullPath);
      assert.ok(stat.size > 0, `Asset file is empty: ${fullPath}`);
    }
  });

  it("defines all public & admin routes cleanly in App.tsx", () => {
    const appTsx = readSrc("src/App.tsx");
    const requiredRoutes = [
      'path="/"',
      'path="/about"',
      'path="/internship"',
      'path="/experience/all"',
      'path="/projects"',
      'path="/projects/all"',
      'path="/skills/all"',
      'path="/certifications"',
      'path="/my-work"',
      'path="/my-work/:slug"',
      'path="/contact"',
      'path="/admin/login"',
      'path="/admin/dashboard"',
    ];
    for (const route of requiredRoutes) {
      assert.ok(appTsx.includes(route), `Missing route definition in src/App.tsx: ${route}`);
    }
  });

  it("registers all 7 portfolio project slugs and documentation components", () => {
    const combinedProjects = `${readSrc("src/lib/initialData.ts")}\n${readProjectModules()}`;
    const expectedSlugs = [
      "brain-tumor-xai",
      "trustmoss",
      "smart-coach-lms",
      "cmrit-placement-portal",
      "caremate-ai",
      "jlivechats",
      "developer-portfolio",
    ];
    for (const slug of expectedSlugs) {
      assert.ok(
        combinedProjects.includes(`slug: "${slug}"`),
        `Project slug missing from project modules: ${slug}`
      );
    }

    assert.ok(fs.existsSync(path.join(ROOT, "src/components/docs/DocLayout.tsx")));
    assert.ok(fs.existsSync(path.join(ROOT, "src/components/docs/TableOfContents.tsx")));

    const detailPage = readSrc("src/pages/ProjectDetailPage.tsx");
    assert.ok(detailPage.includes("DocLayout"), "ProjectDetailPage must use DocLayout");
    assert.ok(detailPage.includes('aria-labelledby='), "Sections must expose semantic aria-labelledby");
  });

  it("enforces contact privacy rules and accurate AWS course certificate labels", () => {
    const initialData = readSrc("src/lib/initialData.ts");
    const about = readSrc("src/components/About.tsx");
    const contact = readSrc("src/components/Contact.tsx");
    const hero = readSrc("src/components/Hero.tsx");

    for (const [name, text] of [
      ["initialData.ts", initialData],
      ["About.tsx", about],
      ["Contact.tsx", contact],
      ["Hero.tsx", hero],
    ]) {
      assert.equal(text.includes("ITPL"), false, `Street address leaked in ${name}`);
      assert.equal(text.includes("bhya23cs"), false, `College email leaked in ${name}`);
    }

    assert.ok(
      hero.includes("Course · Infosys Springboard"),
      "Hero stats card should state Course · Infosys Springboard"
    );
    assert.ok(
      initialData.includes("AWS Certified Developer – Associate (Course Completion)"),
      "Certification name should clearly specify Course Completion"
    );
    assert.ok(
      initialData.includes("https://verify.onwingspan.com"),
      "AWS course completion cert should retain verify.onwingspan.com verification link"
    );
  });

  it("contains valid external URLs across projects and certifications", () => {
    const combined = `${readSrc("src/lib/initialData.ts")}\n${readProjectModules()}`;
    const urlMatches = [...combined.matchAll(/https?:\/\/[^\s"'`]+/g)].map((m) => m[0]);
    assert.ok(urlMatches.length >= 10, "Expected project/profile HTTPS URLs in initialData/projects");
    for (const url of urlMatches) {
      assert.doesNotThrow(() => new URL(url), `Malformed URL: ${url}`);
    }
  });

  it("caps homepage section cards at 6 with dedicated See More routes", () => {
    const home = readSrc("src/pages/Home.tsx");
    for (const tag of [
      "<Skills showAll={false} />",
      "<Experience showAll={false} />",
      "<Projects showAll={false} />",
      "<Certifications showAll={false} />",
    ]) {
      assert.ok(home.includes(tag), `Home.tsx must explicitly pass showAll={false} to ${tag}`);
    }

    for (const file of [
      "src/components/Certifications.tsx",
      "src/components/Projects.tsx",
      "src/components/Experience.tsx",
      "src/components/Skills.tsx",
    ]) {
      const src = readSrc(file);
      assert.ok(src.includes("MAX_VISIBLE = 6"), `${file} must define MAX_VISIBLE = 6`);
      assert.ok(src.includes(".slice(0, MAX_VISIBLE)"), `${file} must slice cards to MAX_VISIBLE`);
      assert.ok(src.includes("See More"), `${file} must render a See More link when overflowing`);
    }
    assert.ok(fs.existsSync(path.join(ROOT, "src/pages/SectionCardsPage.tsx")));
  });

  it("aligns skill categories with resume structure and Core CS fundamentals", () => {
    const initialData = readSrc("src/lib/initialData.ts");
    const skillsSrc = readSrc("src/components/Skills.tsx");
    for (const cat of [
      "Programming Languages",
      "Frontend",
      "Backend",
      "Databases",
      "AI / ML",
      "Cloud & DevOps",
    ]) {
      assert.ok(initialData.includes(`category: "${cat}"`), `Missing skill category: ${cat}`);
    }
    assert.equal(initialData.includes("VS Code"), false, "Filler 'VS Code' should be removed from skills");
    assert.equal(initialData.includes("AI Integration"), false, "Filler 'AI Integration' should be removed from skills");
    assert.ok(skillsSrc.includes("Core CS:"), "Skills section must render Core CS fundamentals strip");
  });

  it("hydrates case study routes synchronously with initialData and fail-fast GET timeout", () => {
    const apiSrc = readSrc("src/lib/api.ts");
    const appSrc = readSrc("src/App.tsx");
    assert.ok(apiSrc.includes("DEFAULT_GET_TIMEOUT_MS"), "api.ts must enforce a GET request timeout");
    assert.ok(apiSrc.includes("AbortController"), "api.ts must abort slow public GET requests");
    const bySlugMatch = apiSrc.slice(apiSrc.indexOf("export function useProjectBySlug"));
    assert.ok(bySlugMatch.includes("initialData:"), "useProjectBySlug must provide synchronous initialData");
    assert.ok(
      appSrc.includes('import ProjectDetailPage from "./pages/ProjectDetailPage"'),
      "App.tsx should eagerly bundle ProjectDetailPage for instant case study navigation"
    );
  });

  it("includes reusable storytelling components and structured project journeys", () => {
    for (const componentPath of [
      "src/components/docs/StoryPlaceholder.tsx",
      "src/components/docs/StoryTimeline.tsx",
      "src/components/docs/ChallengeCaseList.tsx",
      "src/components/docs/ArchitectureDeepDive.tsx",
      "src/components/docs/ImplementationStatusMatrix.tsx",
      "src/components/docs/InterviewPrepPanel.tsx",
      "src/types/project.ts",
      "src/data/projects/index.ts",
    ]) {
      assert.ok(fs.existsSync(path.join(ROOT, componentPath)), `Missing storytelling module: ${componentPath}`);
    }

    const detailPage = readSrc("src/pages/ProjectDetailPage.tsx");
    for (const sectionId of [
      "overview",
      "beginning",
      "problem-statement",
      "research-planning",
      "development-journey",
      "technical-challenges",
      "learning-resources",
      "architecture-deep-dive",
      "results-implementation",
      "hands-on-experience",
      "reflection",
      "interview-prep",
    ]) {
      assert.ok(detailPage.includes(`id: "${sectionId}"`), `ProjectDetailPage missing section id: ${sectionId}`);
    }
  });
});
