/**
 * Screenshots, walkthrough video and cover images.
 *   BASE_URL=https://ashcombe-law-firm.vercel.app pnpm shots
 *   pnpm shots compose   (re-compose covers from existing screenshots)
 */
import { chromium, type Browser, type Page } from "@playwright/test"
import { copyFile, mkdir, readdir, rename, rm } from "node:fs/promises"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { execFileSync } from "node:child_process"

const BASE = process.env.BASE_URL ?? "http://localhost:3600"
const ROOT = process.cwd()
const OUT = path.join(ROOT, "screenshots")
const UPWORK = path.join(ROOT, "upwork")
const PDF = path.join(ROOT, "tests", "sample.pdf")

async function go(page: Page, url: string) {
  for (let i = 1; ; i++) {
    try { await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 }); return } catch (e) { if (i >= 3) throw e; await page.waitForTimeout(1500) }
  }
}
async function prep(page: Page, scroll = true) {
  await page.waitForLoadState("networkidle", { timeout: 60_000 }).catch(() => {})
  await page.addStyleTag({ content: "nextjs-portal{display:none!important} *{caret-color:transparent!important}" })
  await page.evaluate(() => document.fonts.ready)
  if (scroll) {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)) }
      window.scrollTo(0, 0)
    })
  }
  await page.waitForTimeout(600)
}
const shot = async (page: Page, name: string, full = false) => { await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: full }); console.log("  ✓", name) }
const scrollTo = async (page: Page, selector: string, offset = 100) => {
  await page.locator(selector).first().evaluate((el, o) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - o), offset)
  await page.waitForTimeout(600)
}

async function fillEnquiry(page: Page) {
  await page.getByLabel("Full name").fill("Jamie Rowe")
  await page.getByLabel("Email").fill("jamie@example.com")
  await page.getByLabel("Phone").fill("07700 900777")
  await page.getByRole("button", { name: /Choose an area/ }).click()
  await page.getByRole("option", { name: "Employment" }).click()
  await page.getByRole("radio", { name: /Urgent/ }).click()
  await page.getByLabel("What has happened").fill("Dismissed last month without warning or a meeting, after six years in the job. I want to know whether I have a claim.")
  await page.getByLabel("Name of party 1").fill("Castellane Logistics Limited")
  await page.getByLabel("Their relationship to you").fill("Former employer")
  await page.getByTestId("file-input").setInputFiles(PDF)
}

async function desktop(browser: Browser) {
  console.log("desktop")
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" })
  const page = await ctx.newPage()
  for (const [name, url] of [["desktop-home", "/"], ["desktop-practice", "/practice-areas/employment"], ["desktop-practice-areas", "/practice-areas"], ["desktop-fees", "/fees"], ["desktop-team", "/team"], ["desktop-insight", "/insights/unfair-dismissal-time-limits"]] as const) {
    await go(page, BASE + url)
    await prep(page)
    await shot(page, name)
    if (name === "desktop-home") await shot(page, "desktop-home-full", true)
  }
  await go(page, BASE + "/practice-areas/employment")
  await prep(page)
  await scrollTo(page, "#exp-h", 110)
  await shot(page, "desktop-practice-expect")
  await go(page, BASE + "/fees")
  await prep(page)
  await scrollTo(page, "#conveyancing-h", 110)
  await shot(page, "desktop-fees-conveyancing")
  await scrollTo(page, "#quote-h", 160)
  await shot(page, "desktop-fees-quote")

  await go(page, BASE + "/consultation?area=employment")
  await prep(page, false)
  await page.getByTestId("day").nth(2).click()
  await page.getByTestId("time").nth(2).click()
  await page.getByLabel("Full name").fill("Robin Hale")
  await scrollTo(page, "#step-1", 100)
  await shot(page, "desktop-consultation")

  await go(page, BASE + "/admin")
  await prep(page, false)
  await scrollTo(page, "[data-testid=enquiry-list]", 330)
  await shot(page, "desktop-admin")
  await page.getByTestId("enquiry-row").first().click()
  await page.getByTestId("enquiry-detail").waitFor()
  await page.waitForTimeout(500)
  await shot(page, "desktop-admin-conflict")
  await ctx.close()
}

async function mobile(browser: Browser) {
  console.log("mobile")
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: "reduce",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
  })
  const page = await ctx.newPage()
  for (const [name, url] of [["mobile-home", "/"], ["mobile-practice", "/practice-areas/family"], ["mobile-fees", "/fees#conveyancing"]] as const) {
    await go(page, BASE + url)
    await prep(page, false)
    await shot(page, name)
  }
  await go(page, BASE + "/enquiry")
  await prep(page, false)
  await scrollTo(page, "[data-testid=enquiry-form]", 70)
  await shot(page, "mobile-enquiry")
  await fillEnquiry(page)
  await scrollTo(page, "[data-testid=other-parties]", 140)
  await shot(page, "mobile-enquiry-conflict")
  await scrollTo(page, "[data-testid=file-list]", 330)
  await shot(page, "mobile-enquiry-documents")
  for (const cb of await page.getByRole("checkbox").all()) await cb.tap()
  await page.getByTestId("send-enquiry").tap()
  await page.getByTestId("enquiry-sent").waitFor()
  await page.waitForTimeout(400)
  await shot(page, "mobile-enquiry-sent")
  await go(page, BASE + "/consultation")
  await prep(page, false)
  await page.getByTestId("day").nth(1).tap()
  await page.getByTestId("time").nth(1).tap()
  await scrollTo(page, "#step-2", 80)
  await shot(page, "mobile-consultation")
  await ctx.close()
}

async function video(browser: Browser) {
  console.log("video")
  for (const u of ["/", "/practice-areas/employment", "/fees", "/enquiry"]) await fetch(BASE + u).catch(() => {})
  const dir = path.join(OUT, "_video")
  await rm(dir, { recursive: true, force: true })
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, recordVideo: { dir, size: { width: 780, height: 1688 } } })
  const page = await ctx.newPage()
  const pause = (ms: number) => page.waitForTimeout(ms)
  const smooth = (y: number) => page.evaluate((top) => window.scrollTo({ top, behavior: "smooth" }), y)
  await page.goto(BASE + "/", { waitUntil: "load" })
  await pause(2400)
  await smooth(820)
  await pause(2000)
  await page.getByRole("link", { name: /Employment/ }).first().tap()
  await page.waitForURL(/employment/)
  await pause(1200)
  await scrollTo(page, "#exp-h", 80)
  await pause(1500)
  await page.goto(BASE + "/fees#quote", { waitUntil: "load" })
  await pause(900)
  await scrollTo(page, "#quote-h", 70)
  await pause(800)
  await page.getByRole("switch", { name: "Leasehold" }).tap()
  await pause(900)
  await page.goto(BASE + "/enquiry", { waitUntil: "load" })
  await pause(700)
  await page.getByLabel("Full name").pressSequentially("Jamie Rowe", { delay: 35 })
  await page.getByLabel("Email").fill("jamie@example.com")
  await page.getByLabel("Phone").fill("07700 900777")
  await page.getByRole("button", { name: /Choose an area/ }).tap()
  await pause(400)
  await page.getByRole("option", { name: "Employment" }).tap()
  await page.getByRole("radio", { name: /Urgent/ }).tap()
  await page.getByLabel("What has happened").fill("Dismissed last month without warning or a meeting, after six years in the job.")
  await page.getByLabel("Name of party 1").fill("Castellane Logistics Limited")
  await page.getByTestId("file-input").setInputFiles(PDF)
  await scrollTo(page, "[data-testid=file-list]", 300)
  await pause(800)
  for (const cb of await page.getByRole("checkbox").all()) await cb.tap()
  await page.getByTestId("send-enquiry").tap()
  await page.getByTestId("enquiry-sent").waitFor()
  await pause(1600)
  await page.goto(BASE + "/admin", { waitUntil: "load" })
  await pause(700)
  await page.getByTestId("enquiry-row").first().tap()
  await page.getByTestId("enquiry-detail").waitFor()
  await pause(2600)
  await page.getByTestId("enquiry-detail").evaluate((el) => el.scrollTo({ top: 420, behavior: "smooth" }))
  await pause(2400)
  await ctx.close()
  const file = (await readdir(dir)).find((f) => f.endsWith(".webm"))
  if (file) await rename(path.join(dir, file), path.join(OUT, "walkthrough.webm"))
  await rm(dir, { recursive: true, force: true })
  console.log("  ✓ walkthrough.webm")
  fitVideo(path.join(OUT, "walkthrough.webm"), 28)
  try {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", path.join(OUT, "walkthrough.webm"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart", path.join(OUT, "walkthrough.mp4")])
    console.log("  ✓ walkthrough.mp4")
  } catch { console.log("  - ffmpeg not found, skipped mp4") }
}

function fitVideo(file: string, maxSeconds: number) {
  try {
    const d = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString().trim())
    console.log(`  · raw length ${d.toFixed(1)}s`)
    if (!(d > maxSeconds)) return
    const tmp = file.replace(/\.webm$/, ".fit.webm")
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", file, "-filter:v", `setpts=PTS*${(maxSeconds / d).toFixed(4)}`, "-an", "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "34", "-row-mt", "1", tmp])
    execFileSync("mv", [tmp, file])
    console.log(`  ✓ walkthrough sped up ${d.toFixed(1)}s → ${maxSeconds}s`)
  } catch { console.log("  - ffmpeg/ffprobe not found, video length not adjusted") }
}

async function compose(browser: Browser) {
  console.log("compose")
  const html = pathToFileURL(path.join(ROOT, "scripts", "cover.html")).href
  const jobs: { mode: string; out: string; w: number; h: number; q?: Record<string, string> }[] = [
    { mode: "cover", out: path.join(OUT, "cover.png"), w: 1600, h: 1200 },
    { mode: "fiverr", out: path.join(OUT, "fiverr.png"), w: 1280, h: 769 },
    { mode: "og", out: path.join(ROOT, "public", "og.png"), w: 1200, h: 630 },
    { mode: "dribbble", out: path.join(OUT, "dribbble.png"), w: 1600, h: 1200 },
    { mode: "frame", out: path.join(UPWORK, "02-practice-area.png"), w: 1600, h: 1200, q: { shot: "desktop-practice", code: "II", title: "Practice areas that answer the real questions", sub: "What we handle, what to expect step by step, typical timelines and fees for each area." } },
    { mode: "frame", out: path.join(UPWORK, "03-fees-transparency.png"), w: 1600, h: 1200, q: { shot: "desktop-fees-conveyancing", code: "III", title: "Fees laid out the way regulators expect", sub: "Price, what's included and what isn't, disbursements, key stages, timescales and who does the work, plus a live conveyancing quote." } },
    { mode: "frame", out: path.join(UPWORK, "04-consultation-booking.png"), w: 1600, h: 1200, q: { shot: "desktop-consultation", code: "IV", title: "A free 15-minute call, booked in a minute", sub: "Choose the area, a day and a time, phone or video, with a calendar invite on confirmation." } },
    { mode: "phones", out: path.join(UPWORK, "05-mobile-enquiry-form.png"), w: 1600, h: 1200, q: { shots: "mobile-enquiry,mobile-enquiry-conflict,mobile-enquiry-documents", code: "V", title: "A secure enquiry form built for law firms", sub: "Conflict-check parties, document upload with type checks, consent, honeypot and rate limiting." } },
    { mode: "frame", out: path.join(UPWORK, "06-admin-triage.png"), w: 1600, h: 1200, q: { shot: "desktop-admin-conflict", code: "VI", title: "Triage with an automatic conflict check", sub: "Every enquiry is matched against the client and matter register before anyone reads it in full." } },
  ]
  for (const j of jobs) {
    const ctx = await browser.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 })
    const page = await ctx.newPage()
    await page.goto(`${html}?${new URLSearchParams({ mode: j.mode, ...(j.q ?? {}) })}`)
    await page.evaluate(() => document.fonts.ready)
    await page.waitForFunction(() => [...document.images].every((i) => i.complete))
    await page.waitForTimeout(400)
    await page.screenshot({ path: j.out })
    await ctx.close()
    console.log("  ✓", path.relative(ROOT, j.out))
  }
  await copyFile(path.join(OUT, "cover.png"), path.join(UPWORK, "01-cover.png"))
}

async function main() {
  const only = process.argv[2]
  const browser = await chromium.launch()
  await mkdir(OUT, { recursive: true })
  await mkdir(UPWORK, { recursive: true })
  if (!only || only === "screens") { await desktop(browser); await mobile(browser) }
  if (!only || only === "video") await video(browser)
  if (!only || only === "compose") await compose(browser)
  await browser.close()
}
main().catch((e) => { console.error(e); process.exit(1) })
