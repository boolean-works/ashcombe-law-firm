import path from "node:path"
import { expect, test } from "@playwright/test"

const pages = ["/", "/practice-areas", "/practice-areas/property", "/fees", "/team", "/insights", "/insights/leasehold-questions-before-exchange", "/consultation", "/enquiry", "/admin", "/privacy"]

for (const width of [360, 390]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    for (const p of pages) {
      await page.goto(p)
      await page.waitForLoadState("networkidle")
      const sw = await page.evaluate(() => document.documentElement.scrollWidth)
      expect(sw, `${p} at ${width}px`).toBeLessThanOrEqual(width)
    }
  })
}

test("tap targets are at least 44px", async ({ page }) => {
  for (const p of ["/", "/fees", "/consultation", "/enquiry"]) {
    await page.goto(p)
    await page.waitForLoadState("networkidle")
    const small = await page.evaluate(() =>
      [...document.querySelectorAll("main a, main button, main input, main [role=radio], header a, header button")]
        .filter((el) => {
          const r = el.getBoundingClientRect()
          if (r.width === 0 || el.closest("[aria-hidden='true']") || (el as HTMLInputElement).type === "hidden" || el.classList.contains("sr-only")) return false
          const block = el.closest("p, li, dd")
          if (el.tagName === "A" && block && block.textContent !== el.textContent) return false // inline text link
          return r.height < 43.5 && r.width < 43.5
        })
        .map((el) => `${el.tagName} ${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30)} ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`),
    )
    expect(small, p).toEqual([])
  }
})

test("mobile menu and mobile enquiry upload", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Open menu" }).click()
  await page.getByRole("dialog").getByRole("link", { name: "Fees" }).click()
  await expect(page).toHaveURL(/\/fees$/)
  await page.goto("/enquiry")
  await page.getByTestId("file-input").setInputFiles(path.join(__dirname, "sample.pdf"))
  await expect(page.getByTestId("file-list")).toContainText("sample.pdf")
  await page.getByRole("button", { name: "Remove sample.pdf" }).click()
  await expect(page.getByTestId("file-list")).toHaveCount(0)
})
