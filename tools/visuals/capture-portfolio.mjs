import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUTPUT = path.join(ROOT, "public", "images");
const BASE_URL = "http://127.0.0.1:4173/ChristopherRodriguezCVOnline/";
const DEBUG_PORT = 9333;

const EDGE_CANDIDATES = [
  process.env.EDGE_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);

const browserPath = EDGE_CANDIDATES.find((candidate) => existsSync(candidate));
if (!browserPath) {
  throw new Error("Microsoft Edge or Chrome was not found. Set EDGE_PATH and retry.");
}

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function stopProcessTree(child) {
  if (!child?.pid || child.exitCode !== null) return;
  if (process.platform === "win32") {
    await new Promise((resolve) => {
      const taskkill = spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], {
        stdio: "ignore",
        windowsHide: true,
      });
      taskkill.once("exit", resolve);
      taskkill.once("error", resolve);
    });
    return;
  }
  child.kill("SIGTERM");
  await Promise.race([new Promise((resolve) => child.once("exit", resolve)), sleep(2_000)]);
}

async function waitForUrl(url, attempts = 100) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return response;
    } catch {
      // The local server/browser is still starting.
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CdpPage {
  constructor(webSocketUrl) {
    this.socket = new WebSocket(webSocketUrl);
    this.sequence = 0;
    this.pending = new Map();
  }

  async open() {
    await new Promise((resolve, reject) => {
      this.socket.addEventListener("open", resolve, { once: true });
      this.socket.addEventListener("error", reject, { once: true });
    });
    this.socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (!message.id || !this.pending.has(message.id)) return;
      const { resolve, reject } = this.pending.get(message.id);
      this.pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result ?? {});
    });
  }

  command(method, params = {}) {
    const id = ++this.sequence;
    this.socket.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }

  close() {
    this.socket.close();
  }
}

async function waitForApp(page) {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const result = await page.command("Runtime.evaluate", {
      expression: "document.readyState === 'complete' && Boolean(document.querySelector('#hero'))",
      returnByValue: true,
    });
    if (result.result?.value === true) {
      await sleep(700);
      return;
    }
    await sleep(100);
  }
  throw new Error("The portfolio did not finish rendering.");
}

async function setViewport(page, width, height, mobile = false) {
  await page.command("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile,
    screenWidth: width,
    screenHeight: height,
  });
  await page.command("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
}

async function navigate(page, url) {
  await page.command("Page.navigate", { url });
  await waitForApp(page);
  await waitForMedia(page);
}

async function waitForMedia(page) {
  await page.command("Runtime.evaluate", {
    // Lazy images below the fold never load in a fixed viewport, so only eager images are awaited,
    // with a timeout so a slow asset cannot hang the capture.
    expression: `Promise.race([
      Promise.all([
        document.fonts.ready,
        ...Array.from(document.images)
          .filter((img) => img.loading !== "lazy")
          .map((img) => (img.complete ? null : new Promise((resolve) => { img.onload = img.onerror = resolve; }))),
      ]),
      new Promise((resolve) => setTimeout(resolve, 8000)),
    ]).then(() => true)`,
    awaitPromise: true,
  });
  await sleep(600);
}

async function screenshot(page, relativePath, format = "jpeg", quality = 86) {
  const result = await page.command("Page.captureScreenshot", {
    format,
    quality: format === "jpeg" ? quality : undefined,
    fromSurface: true,
    captureBeyondViewport: false,
  });
  writeFileSync(path.join(ROOT, relativePath), Buffer.from(result.data, "base64"));
}

function imageData(relativePath, mimeType) {
  return `data:${mimeType};base64,${readFileSync(path.join(ROOT, relativePath)).toString("base64")}`;
}

function buildTour() {
  const desktop = imageData("public/images/portfolio-desktop.jpg", "image/jpeg");
  const teaching = imageData("public/images/portfolio-current-teaching.jpg", "image/jpeg");
  const mobile = imageData("public/images/portfolio-mobile.jpg", "image/jpeg");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750" role="img" aria-labelledby="title desc">
  <title id="title">Christopher Rodríguez bilingual portfolio tour</title>
  <desc id="desc">A brief three-scene tour of the real English desktop hero, current teaching roles and Spanish mobile interface. Reduced-motion readers see the first scene without animation.</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#061f40"/><stop offset="1" stop-color="#0a3161"/></linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#000" flood-opacity=".35"/></filter>
  </defs>
  <style>
    .frame{opacity:0;animation:scene 12s ease-in-out infinite}.frame.two{animation-delay:-8s}.frame.three{animation-delay:-4s}
    .label{font:700 20px system-ui,Segoe UI,sans-serif;letter-spacing:2px;fill:#ff8a96}.title{font:800 34px Georgia,serif;fill:#fbfaf6}
    @keyframes scene{0%,29%{opacity:1}33%,100%{opacity:0}}
    @media (prefers-reduced-motion:reduce){.frame{animation:none!important;opacity:0}.frame.one{opacity:1}}
  </style>
  <rect width="1200" height="750" rx="28" fill="url(#bg)"/>
  <g class="frame one"><text x="54" y="48" class="label">ENGLISH · DESKTOP</text><image href="${desktop}" x="44" y="72" width="1112" height="634" preserveAspectRatio="xMidYMid slice" filter="url(#shadow)"/></g>
  <g class="frame two"><text x="54" y="48" class="label">CURRENT TEACHING · VERIFIED CONTENT STATES</text><image href="${teaching}" x="44" y="72" width="1112" height="634" preserveAspectRatio="xMidYMid slice" filter="url(#shadow)"/></g>
  <g class="frame three"><text x="54" y="88" class="label">ESPAÑOL · MOBILE</text><text x="54" y="132" class="title">Una experiencia bilingüe y accesible</text><text x="54" y="176" fill="#c9d6ea" font-family="system-ui,Segoe UI,sans-serif" font-size="22">Preferencias persistentes · navegación clara · movimiento reducido</text><image href="${mobile}" x="720" y="42" width="410" height="666" preserveAspectRatio="xMidYMid slice" filter="url(#shadow)"/></g>
</svg>\n`;
  writeFileSync(path.join(OUTPUT, "portfolio-tour.svg"), svg);
}

// Social card in the "Liberty classroom" palette. It is rendered inside the running app so the
// self-hosted Fraunces and Inter fonts are available.
function socialPreviewMarkup() {
  const desktop = imageData("public/images/portfolio-desktop.jpg", "image/jpeg");
  const css = `
    html,body{margin:0!important;width:1280px!important;height:640px!important;overflow:hidden!important;background:#fbfaf6!important}
    .og{position:fixed;inset:0;z-index:2147483647;box-sizing:border-box;font-family:"Inter Variable",Inter,"Segoe UI",sans-serif;color:#0a1f3d;background:radial-gradient(circle at 82% 30%,#e7ecf5 0,transparent 42%),linear-gradient(135deg,#fbfaf6,#f2efe6)}
    .og *{box-sizing:border-box}
    .og .ribbon{position:absolute;left:0;right:0;top:0;height:12px;background:linear-gradient(90deg,#0a3161 0 42%,#fbfaf6 42% 43%,#b22234 43% 100%)}
    .og .copy{position:absolute;left:72px;top:74px;width:560px}
    .og .eyebrow{display:inline-flex;gap:10px;align-items:center;padding:10px 18px;border-radius:999px;background:#0a3161;color:#fbfaf6;font-weight:800;letter-spacing:2.4px;font-size:15px}
    .og .eyebrow b{color:#ff8a96}
    .og h1{font-family:"Fraunces Variable",Fraunces,Georgia,serif;font-size:66px;line-height:1;margin:30px 0 16px;letter-spacing:-1.5px;color:#0a1f3d;font-weight:700}
    .og .role{font-family:"Fraunces Variable",Fraunces,Georgia,serif;font-style:italic;font-size:29px;color:#b22234;font-weight:600}
    .og .rule{width:120px;height:5px;margin:22px 0;background:linear-gradient(90deg,#b22234 0 60%,#0a3161 60% 100%);border-radius:3px}
    .og .summary{font-size:21px;line-height:1.45;color:#33435e;margin:0}
    .og .chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
    .og .chip{padding:9px 15px;border:1.5px solid #0a316133;border-radius:999px;font-size:15px;font-weight:700;color:#0a3161;background:#fff}
    .og .browser{position:absolute;right:-40px;top:96px;width:640px;height:430px;border:3px solid #0a3161;border-radius:22px;background:#0a1f3d;box-shadow:0 30px 80px #0a1f3d55;overflow:hidden;transform:rotate(-1.5deg)}
    .og .bar{height:36px;background:#0a3161;display:flex;align-items:center;gap:8px;padding:0 15px}
    .og .dot{width:10px;height:10px;border-radius:50%;background:#b22234}.og .dot:nth-child(2){background:#fbfaf6}.og .dot:nth-child(3){background:#7cc4fa}
    .og .browser img{display:block;width:100%;height:394px;object-fit:cover;object-position:top}
    .og .footer{position:absolute;left:73px;bottom:40px;color:#5b6b85;font-size:15px;letter-spacing:1.2px}`;
  const html = `<div class="og"><div class="ribbon"></div><section class="copy"><div class="eyebrow"><b>★</b>ENGLISH EDUCATOR PORTFOLIO</div><h1>Christopher<br>Rodríguez</h1><div class="role">English Educator · ESL Specialist</div><div class="rule"></div><p class="summary">Practical English education shaped by 28 years of experience, in English and Spanish.</p><div class="chips"><span class="chip">Conversational Bootcamp</span><span class="chip">Executive Voice Bootcamp</span><span class="chip">EN + ES</span></div></section><div class="browser"><div class="bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div><img src="${desktop}" alt=""></div><div class="footer">liriothteltanion.github.io/ChristopherRodriguezCVOnline</div></div>`;
  return { css, html };
}

// Edge starts through a short-lived launcher, so killing the spawned PID can leave the real
// browser running and holding the debug port. Ask the browser itself to exit first.
async function closeBrowser() {
  try {
    const version = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`)).json();
    const socket = new WebSocket(version.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true });
      socket.addEventListener("error", reject, { once: true });
    });
    socket.send(JSON.stringify({ id: 1, method: "Browser.close" }));
    await sleep(1000);
  } catch {
    // The browser is already gone.
  }
}

mkdirSync(OUTPUT, { recursive: true });
const profileDir = mkdtempSync(path.join(tmpdir(), "christopher-portfolio-capture-"));
const vitePath = path.join(ROOT, "node_modules", "vite", "bin", "vite.js");
const vite = spawn(process.execPath, [vitePath, "--host", "127.0.0.1", "--port", "4173"], {
  cwd: ROOT,
  stdio: "ignore",
});
const browser = spawn(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${profileDir}`,
    "about:blank",
  ],
  { stdio: "ignore", windowsHide: true },
);

let page;
try {
  await waitForUrl(BASE_URL);
  await waitForUrl(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
  const targetResponse = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, {
    method: "PUT",
  });
  const target = await targetResponse.json();
  page = new CdpPage(target.webSocketDebuggerUrl);
  await page.open();
  await page.command("Page.enable");
  await page.command("Runtime.enable");
  const initialPreferencesScript = await page.command("Page.addScriptToEvaluateOnNewDocument", {
    source: `try { localStorage.setItem('cr-language','en'); localStorage.setItem('cr-theme','light'); localStorage.setItem('cr-color-theme','liberty'); } catch {}`,
  });

  await setViewport(page, 1440, 900);
  await navigate(page, BASE_URL);
  await screenshot(page, "public/images/portfolio-desktop.jpg");

  await page.command("Runtime.evaluate", {
    expression:
      "document.querySelector('#current-teaching')?.scrollIntoView({block:'start'}); true",
  });
  await sleep(1800);
  await screenshot(page, "public/images/portfolio-current-teaching.jpg");

  await page.command("Runtime.evaluate", {
    expression: "localStorage.setItem('cr-language','es'); true",
  });
  await page.command("Page.removeScriptToEvaluateOnNewDocument", {
    identifier: initialPreferencesScript.identifier,
  });
  await setViewport(page, 430, 932, true);
  await navigate(page, `${BASE_URL}?capture=mobile`);
  await page.command("Runtime.evaluate", { expression: "window.scrollTo(0, 0); true" });
  await sleep(250);
  await screenshot(page, "public/images/portfolio-mobile.jpg");

  buildTour();

  await setViewport(page, 1280, 640);
  await navigate(page, BASE_URL);
  const card = socialPreviewMarkup();
  await page.command("Runtime.evaluate", {
    expression: `(() => {
      const style = document.createElement("style");
      style.textContent = ${JSON.stringify(card.css)};
      document.head.appendChild(style);
      document.body.innerHTML = ${JSON.stringify(card.html)};
      window.scrollTo(0, 0);
      return document.fonts.ready.then(() => document.querySelector(".og img").decode()).then(() => true);
    })()`,
    awaitPromise: true,
  });
  await sleep(500);
  await screenshot(page, "public/images/christopher-portfolio-social-preview.png", "png");

  const socialBytes = readFileSync(
    path.join(OUTPUT, "christopher-portfolio-social-preview.png"),
  ).length;
  if (socialBytes >= 1_000_000) {
    throw new Error(`Social preview is ${socialBytes} bytes; it must stay below 1 MB.`);
  }
  console.log(`✅ Real portfolio visuals captured · social preview ${socialBytes} bytes`);
} finally {
  await closeBrowser();
  page?.close();
  await stopProcessTree(browser);
  await stopProcessTree(vite);
  await sleep(500);
  const safeTempRoot = path.resolve(tmpdir());
  const resolvedProfile = path.resolve(profileDir);
  if (resolvedProfile.startsWith(`${safeTempRoot}${path.sep}`)) {
    rmSync(resolvedProfile, { recursive: true, force: true, maxRetries: 6, retryDelay: 250 });
  }
}
