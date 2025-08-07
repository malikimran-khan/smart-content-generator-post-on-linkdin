import puppeteer from "puppeteer";

export const postLinkedIn = async (postText) => {
  const email = process.env.LINKEDIN_EMAIL;
  const password = process.env.LINKEDIN_PASSWORD;

  try {
    const browser = await puppeteer.launch({
      headless: false,
      slowMo: 50,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });

    // 1. Login
    console.log("Navigating to login...");
    await page.goto("https://www.linkedin.com/login", {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    console.log("Typing credentials...");
    await page.type("#username", email, { delay: 100 });
    await page.type("#password", password, { delay: 100 });
    await page.click("[type='submit']");

    await page.waitForNavigation({ waitUntil: "domcontentloaded", timeout: 30000 });

    const currentUrl = page.url();
    if (currentUrl.includes("checkpoint")) throw new Error("Checkpoint verification required.");
    if (currentUrl.includes("/login")) throw new Error("Login failed. Check credentials.");

    // 2. Go to feed
    console.log("Navigating to feed...");
    await page.goto("https://www.linkedin.com/feed/", {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    await new Promise((r) => setTimeout(r, 5000)); // Wait for feed to load

    // 3. Click "Start a post"
    console.log("Opening post modal...");
const startPostButton = await page.evaluateHandle(() => {
  const buttons = Array.from(document.querySelectorAll("button"));
  return buttons.find(btn => btn.innerText.trim() === "Start a post") || null;
});

if (!startPostButton) {
  await page.screenshot({ path: "start_post_not_found.png" });
  throw new Error("Start a post button not found.");
}

await startPostButton.click();

    // 4. Wait for textbox and type content
    console.log("Typing post content...");
    await page.waitForSelector("div[role='textbox']", {
      visible: true,
      timeout: 15000,
    });
    await page.type("div[role='textbox']", postText, { delay: 30 });

    // 5. Click "Post"
    console.log("Clicking post button...");
    await page.waitForSelector("button.share-actions__primary-action", {
      visible: true,
      timeout: 15000,
    });
    await page.click("button.share-actions__primary-action");

    // 6. Done
    console.log("Waiting for confirmation...");
    await new Promise((r) => setTimeout(r, 5000));

    await browser.close();
    return true;
  } catch (error) {
    console.error("LinkedIn post failed:", error.message);
    return false;
  }
};
