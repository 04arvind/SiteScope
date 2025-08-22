import { chromium } from "playwright";

export const scrapeWebsite = async (url) => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto(url, { timeout: 15000, waitUntil: "domcontentloaded" });

    const brandName =
      (await page.title()) ||
      (await page
        .$eval("meta[property='og:site_name']", (el) => el.content)
        .catch(() => null));

    const description =
      (await page
        .$eval("meta[property='og:description']", (el) => el.content)
        .catch(() => null)) ||
      (await page
        .$eval("meta[name='description']", (el) => el.content)
        .catch(() => null)) ||
      (await page.$eval("p", (el) => el.textContent).catch(() => null));

    await browser.close();

    return {
      title: brandName || "Untitled",
      description: description || "No description available",
      content: description || "No content available",
    };
  } catch (error) {
    await browser.close();
    throw new Error(`Scraping failed: ${error.message}`);
  }
};
