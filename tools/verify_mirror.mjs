// Drive the CatMeme Mirror page in real Chrome with a video file as the webcam.
//
//   python -m http.server 5180 --bind 127.0.0.1        (from the repo root)
//   node tools/verify_mirror.mjs <camera.mjpeg> <screenshot folder> [--mobile]
//
// Make camera.mjpeg with tests/fake_camera.py in the CatMeme Mirror repo. Needs
// playwright-core: `npm install` in .claude/skills/verify-site/harness, or set
// PLAYWRIGHT_FROM to any package.json that has it. VERIFY_CHANNEL=msedge for Edge.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";

const [camera, out] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const mobile = process.argv.includes("--mobile");
if (!camera || !out) { console.error("usage: node tools/verify_mirror.mjs <camera.mjpeg> <screenshot folder> [--mobile]"); process.exit(2); }
const harness = fileURLToPath(new URL("../.claude/skills/verify-site/harness/package.json", import.meta.url));
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || harness)("playwright-core");
const BASE = process.env.VERIFY_BASE || "http://127.0.0.1:5180/";
mkdirSync(out, { recursive: true });

let failed = 0;
const check = (name, ok, detail = "") => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` (${detail})` : ""}`); };

const browser = await chromium.launch({
  channel: process.env.VERIFY_CHANNEL || "chrome",
  args: ["--enable-gpu", "--use-fake-device-for-media-stream", `--use-file-for-fake-video-capture=${resolve(camera)}`],
});

async function visit({ allow = true, hash = "#/mirror" } = {}) {
  const ctx = await browser.newContext({
    ...(mobile ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } }),
    reducedMotion: "reduce", permissions: allow ? ["camera"] : [],
  });
  const page = await ctx.newPage();
  const seen = { urls: [], sent: [], errors: [] };
  page.on("request", (r) => { seen.urls.push(r.url()); if (r.method() !== "GET" || r.postData()) seen.sent.push(`${r.method()} ${r.url()}`); });
  page.on("websocket", (w) => seen.sent.push(`websocket ${w.url()}`));
  page.on("pageerror", (e) => seen.errors.push(e.message));
  await page.addInitScript(() => {
    window.__tracks = [];
    const real = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (c) => { const s = await real(c); window.__tracks.push(...s.getTracks()); window.__asked = c; return s; };
  });
  await page.goto(BASE + hash, { waitUntil: "load" });
  const ui = {
    ctx, page, seen,
    toggle: () => page.locator("#mirror-toggle").click(),
    state: () => page.locator(".mirror").getAttribute("data-state"),
    status: () => page.locator("#mirror-status").textContent(),
    until: (s, timeout = 45000) => page.waitForSelector(`.mirror[data-state="${s}"]`, { state: "attached", timeout }),
    live: () => page.evaluate(() => window.__tracks.filter((t) => t.readyState === "live").length),
    painted: () => page.evaluate(() => { const c = document.querySelector("#mirror-you"); return c.getContext("2d").getImageData(0, 0, c.width, c.height).data.some((v) => v); }),
    shot: (name) => page.screenshot({ path: join(out, `${mobile ? "mobile" : "desktop"}-${name}.png`), fullPage: mobile }),
  };
  return ui;
}

async function normalVisit() {
  const v = await visit();
  const engine = () => v.seen.urls.filter((u) => u.includes("/catmeme/") && !u.includes("/cats/"));
  check("nothing heavy loads, and no camera, before the click", engine().length === 0 && (await v.live()) === 0);
  check("fits the width", await v.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await v.page.waitForFunction(() => document.querySelector("#mirror-cat").naturalWidth > 0, null, { timeout: 5000 }).catch(() => {});
  check("the waiting cat is there before anything starts", await v.page.evaluate(() => document.querySelector("#mirror-cat").naturalWidth > 0));
  await v.shot("1-idle");
  await v.toggle();
  await v.until("running");
  check("camera is on, video only", (await v.live()) === 1 && await v.page.evaluate(() => window.__asked.audio === false));

  // watch one full loop of the recording
  const cats = [];
  const t0 = Date.now();
  while (Date.now() - t0 < 41000) {
    const now = await v.page.locator("#mirror-cat").getAttribute("data-cat");
    if (cats.at(-1) !== now) { cats.push(now); if (["scuba", "thumbsup"].includes(now) && cats.filter((c) => c === now).length === 1) await v.shot(`2-${now}`); }
    await v.page.waitForTimeout(60);
  }
  const want = ["thumbsup", "tongue", "shocked", "scuba", "smile", "default"];
  check("every cat appeared", want.every((c) => cats.includes(c)), cats.join(" > "));

  await v.page.locator("#lamp").click();
  await v.shot("3-dark");
  await v.page.locator('a.tab[data-tab="connect"]').click();
  await v.page.waitForTimeout(300);
  check("another tab of the notebook turns the camera off", (await v.live()) === 0 && (await v.state()) === "idle");
  await v.page.locator('a.tab[data-tab="mirror"]').click();
  check("no frame is left behind", !(await v.painted()));

  const before = engine().length, again = Date.now();
  await v.toggle();
  await v.until("running");
  check("turning it back on reuses the loaded model", engine().length === before, `${Date.now() - again} ms`);
  await v.toggle();
  check("the button turns the camera off", (await v.live()) === 0 && (await v.state()) === "idle");

  await v.toggle();
  await v.until("running");
  await v.page.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
  check("hiding the browser tab turns the camera off (simulated)", (await v.live()) === 0, await v.status());

  const outside = [...new Set(v.seen.urls.filter((u) => /^(https?|wss?):/.test(u) && !u.startsWith(BASE)).map((u) => new URL(u).host))];
  check("only the site's existing fonts come from elsewhere", outside.every((h) => /^fonts\.(googleapis|gstatic)\.com$/.test(h)), outside.join(", "));
  check("nothing was sent", v.seen.sent.length === 0, v.seen.sent.join(", "));
  check("no page errors", v.seen.errors.length === 0, v.seen.errors.join(" | "));
  await v.ctx.close();
}

async function thingsGoWrong() {
  let v = await visit({ allow: false });
  await v.toggle();
  await v.until("idle");
  await v.page.waitForFunction(() => /blocked/.test(document.querySelector("#mirror-status").textContent), null, { timeout: 8000 }).catch(() => {});
  check("a refused camera is explained", /blocked the camera/.test(await v.status()), await v.status());
  await v.shot("4-blocked");
  await v.ctx.close();

  for (const name of ["NotFoundError", "NotReadableError"]) {
    v = await visit();
    await v.page.evaluate((n) => { navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException("x", n)); }, name);
    await v.toggle();
    await v.page.waitForTimeout(800);
    check(`${name} is explained`, /can't find a camera|camera is busy/.test(await v.status()), await v.status());
    await v.ctx.close();
  }

  v = await visit();
  await v.page.route("**/hand_landmarker.task", (r) => r.abort());
  await v.toggle();
  await v.page.waitForFunction(() => /didn't load/.test(document.querySelector("#mirror-status").textContent), null, { timeout: 45000 }).catch(() => {});
  check("a failed download is explained and frees the camera", (await v.live()) === 0 && /didn't load/.test(await v.status()), await v.status());
  await v.page.unroute("**/hand_landmarker.task");
  await v.toggle();
  await v.until("running");
  check("trying again works", (await v.live()) === 1);
  await v.ctx.close();

  v = await visit();
  await v.page.route("**/face_landmarker.task", async (r) => { await new Promise((ok) => setTimeout(ok, 2500)); await r.continue().catch(() => {}); });
  await v.toggle();
  await v.page.waitForFunction(() => window.__tracks.length > 0);
  await v.toggle();
  await v.page.waitForTimeout(6000);
  check("cancelling while it loads leaves the camera off", (await v.live()) === 0 && (await v.state()) === "idle");
  check("no page errors", v.seen.errors.length === 0, v.seen.errors.join(" | "));
  await v.ctx.close();
}

try { await Promise.all([normalVisit(), thingsGoWrong()]); } catch (e) { failed++; console.log("FAIL", e.message); } finally { await browser.close(); }
process.exit(failed ? 1 : 0);
