import { test, expect } from "@playwright/test";

const BASE_PATH = "/is218-portfolio/site";

const PAGES = [
  { name: "Home (Layout B)", path: `${BASE_PATH}/` },
  { name: "About", path: `${BASE_PATH}/about/` },
  { name: "Arena Climb case study", path: `${BASE_PATH}/work/arena-climb/` },
  { name: "Customer Studio case study", path: `${BASE_PATH}/work/customer-studio/` },
  { name: "Portfolio case study", path: `${BASE_PATH}/work/portfolio/` },
  { name: "Archived Layout A", path: `${BASE_PATH}/option-a/` },
];

const VIEWPORTS = [
  { label: "mobile 375px", width: 375, height: 812 },
  { label: "desktop 1280px", width: 1280, height: 800 },
];

test.describe("Portfolio site integrated checks", () => {
  for (const vp of VIEWPORTS) {
    test(`no horizontal overflow and valid images at ${vp.label}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      for (const route of PAGES) {
        const response = await page.goto(route.path, { waitUntil: "networkidle" });
        expect(response?.status(), `${route.name} HTTP status`).toBe(200);

        // Allow entry animations to complete
        await page.waitForTimeout(450);

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));

        expect(
          overflow.scrollWidth,
          `${route.name} at ${vp.label} has horizontal scroll (${overflow.scrollWidth} > ${overflow.innerWidth})`
        ).toBeLessThanOrEqual(overflow.innerWidth);

        const brokenImages = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll("img"));
          return imgs
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => img.getAttribute("src"));
        });
        expect(brokenImages, `${route.name} broken images`).toEqual([]);
      }
    });
  }

  test("keyboard navigation reaches every link/button with visible focus outline", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    for (const route of PAGES) {
      await page.goto(route.path, { waitUntil: "networkidle" });
      await page.waitForTimeout(350);

      const targets = await page.evaluate(() => {
        const els = Array.from(document.querySelectorAll("a[href], button:not([disabled])"));
        return els
          .filter((el) => {
            const style = window.getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
          })
          .map((el, idx) => {
            el.setAttribute("data-kb-idx", String(idx));
            return {
              idx,
              text: (el.textContent || "").trim() || el.getAttribute("aria-label") || "(no label)",
              href: el.getAttribute("href"),
            };
          });
      });

      expect(targets.length, `${route.name} should have interactive elements`).toBeGreaterThan(0);

      const visited = new Set<number>();
      const maxTabs = targets.length + 15;

      for (let step = 0; step < maxTabs; step++) {
        await page.keyboard.press("Tab");
        const activeInfo = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement | null;
          if (!el) return null;
          const idxAttr = el.getAttribute("data-kb-idx");
          if (idxAttr === null) return null;
          const style = window.getComputedStyle(el);
          const outlineWidth = parseFloat(style.outlineWidth || "0");
          const hasOutline = style.outlineStyle !== "none" && outlineWidth >= 1;
          const hasBoxShadow = style.boxShadow !== "none" && style.boxShadow !== "";
          const focusVisible = el.matches(":focus-visible");
          return {
            idx: Number(idxAttr),
            text: (el.textContent || "").trim(),
            hasVisibleFocus: focusVisible && (hasOutline || hasBoxShadow),
            outlineStyle: style.outlineStyle,
            outlineWidth: style.outlineWidth,
            boxShadow: style.boxShadow,
          };
        });

        if (activeInfo) {
          visited.add(activeInfo.idx);
          expect(
            activeInfo.hasVisibleFocus,
            `${route.name}: "${activeInfo.text}" lacks visible focus indicator (outline: ${activeInfo.outlineStyle} ${activeInfo.outlineWidth}, boxShadow: ${activeInfo.boxShadow})`
          ).toBe(true);
        }

        if (visited.size === targets.length) break;
      }

      const missed = targets.filter((t) => !visited.has(t.idx));
      expect(
        missed,
        `${route.name}: unreachable via Tab: ${JSON.stringify(missed)}`
      ).toEqual([]);
    }
  });

  test("case studies follow Field Notes structure and layout B rules", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    // Home has no layout switcher
    await page.goto(`${BASE_PATH}/`, { waitUntil: "networkidle" });
    await expect(page.locator("aside[aria-label='Reviewer layout switcher']")).toHaveCount(0);

    // Option A is marked archived and has no layout switcher
    await page.goto(`${BASE_PATH}/option-a/`, { waitUntil: "networkidle" });
    await expect(page.locator("aside[aria-label='Reviewer layout switcher']")).toHaveCount(0);
    await expect(page.locator("aside[aria-label='Archived layout option']")).toBeVisible();

    // Both case studies use the required heading order and have Links + Not checked yet
    for (const slug of ["arena-climb", "customer-studio", "portfolio"]) {
      await page.goto(`${BASE_PATH}/work/${slug}/`, { waitUntil: "networkidle" });
      const headings = await page.locator("main h2").allTextContents();
      const required = [
        "Links",
        "Problem",
        "Who it was for",
        "What I built",
        "How I checked it",
        "What's next",
      ];
      // Required headings appear in order; a peer-review section may sit before "What's next"
      expect(headings.filter((h) => required.includes(h))).toEqual(required);
      await expect(page.locator("main")).toContainText("Not checked yet:");
    }
  });

  test("internal links return 200 and external links are checked & reported", async ({ page, baseURL }) => {
    const internalLinks = new Set<string>();
    const externalLinks = new Set<string>();
    const placeholderLinks: { page: string; label: string; href: string }[] = [];
    const anchorErrors: string[] = [];

    for (const route of PAGES) {
      await page.goto(route.path, { waitUntil: "networkidle" });

      const links = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("a[href]")).map((a) => ({
          href: a.getAttribute("href") || "",
          label: (a.textContent || "").trim(),
          isPlaceholder: a.getAttribute("data-placeholder") === "true",
        }));
      });

      for (const link of links) {
        if (link.isPlaceholder || link.href === "#") {
          placeholderLinks.push({ page: route.path, label: link.label, href: link.href });
          continue;
        }
        if (link.href.startsWith("mailto:")) {
          if (!link.href.includes("@")) {
            anchorErrors.push(`${route.path}: invalid mailto "${link.href}"`);
          }
          continue;
        }
        if (link.href.startsWith("#")) {
          const targetId = link.href.slice(1);
          const exists = await page.evaluate((id) => Boolean(document.getElementById(id)), targetId);
          if (!exists) {
            anchorErrors.push(`${route.path}: missing anchor target #${targetId}`);
          }
          continue;
        }

        const resolved = new URL(link.href, `${baseURL}${route.path}`);
        if (resolved.origin === baseURL) {
          internalLinks.add(resolved.pathname);
        } else {
          externalLinks.add(resolved.toString());
        }
      }
    }

    expect(anchorErrors, "Invalid mailto or missing in-page anchors").toEqual([]);

    if (placeholderLinks.length > 0) {
      console.log("\n[ADD] Placeholder links (expected until filled):");
      for (const p of placeholderLinks) {
        console.log(`  - ${p.page}: "${p.label}" (${p.href})`);
      }
    }

    // Fail build if any non-placeholder internal link returns non-200
    const brokenInternal: { path: string; status: number }[] = [];
    console.log("\nInternal link check:");
    for (const internalPath of Array.from(internalLinks).sort()) {
      const resp = await page.request.get(internalPath);
      const status = resp.status();
      console.log(`  [${status}] ${internalPath}`);
      if (status !== 200) {
        brokenInternal.push({ path: internalPath, status });
      }
    }
    expect(brokenInternal, "Broken internal links found").toEqual([]);

    // Report external links (never fail build)
    console.log("\nExternal link report (informational, non-blocking):");
    for (const extUrl of Array.from(externalLinks).sort()) {
      try {
        const resp = await page.request.get(extUrl, {
          timeout: 10000,
          headers: {
            "User-Agent": "Mozilla/5.0 (compatible; PortfolioLinkCheck/1.0)",
          },
        });
        console.log(`  [${resp.status()}] ${extUrl}`);
      } catch (err) {
        const message = err instanceof Error ? err.message.split("\n")[0] : String(err);
        console.log(`  [ERROR: ${message}] ${extUrl}`);
      }
    }
  });
});
