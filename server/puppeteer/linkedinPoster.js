import puppeteer from "puppeteer";

/** Wait until one of the selectors exists; return that selector string (LinkedIn A/B tests markup). */
async function waitForFirstSelector(page, selectors, options = {}) {
  const { timeout = 25000, visible = true } = options;
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    for (const sel of selectors) {
      try {
        const el = await page.$(sel);
        if (el) {
          if (visible) {
            const box = await el.boundingBox();
            if (!box) {
              await el.dispose();
              continue;
            }
          }
          await el.dispose();
          return sel;
        }
      } catch {
        /* next */
      }
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`No element found for selectors: ${selectors.join(", ")}`);
}

async function clearAndType(page, selector, text, delay = 80) {
  await page.waitForSelector(selector, { visible: true, timeout: 20000 });
  await page.click(selector, { clickCount: 3 });
  await page.type(selector, text, { delay });
}

/** Some regions show a cookie / consent layer above the form. */
async function dismissCookieOrConsentBanners(page) {
  try {
    await page.evaluate(() => {
      const candidates = Array.from(
        document.querySelectorAll(
          'button, [role="button"], a.artdeco-button, .artdeco-global-alert__action'
        )
      );
      const btn = candidates.find((b) => {
        const t = (b.textContent || "").trim();
        return /^(accept|agree|continue|got it)$/i.test(t) || /^accept all$/i.test(t);
      });
      if (btn) btn.click();
    });
  } catch {
    /* ignore */
  }
}

/**
 * Find username + password fields on a Page or Frame; return selectors or null.
 */
async function findLoginFieldSelectors(target) {
  return target.evaluate(() => {
    const collectInputsDeep = (documentRoot) => {
      const out = [];
      const visit = (root) => {
        if (!root || !root.querySelectorAll) return;
        root.querySelectorAll("input").forEach((i) => out.push(i));
        root.querySelectorAll("*").forEach((el) => {
          if (el.shadowRoot) visit(el.shadowRoot);
        });
      };
      visit(documentRoot);
      return out;
    };

    const inputs = collectInputsDeep(document);
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      const st = window.getComputedStyle(el);
      return r.width > 0 && r.height > 0 && st.visibility !== "hidden" && st.display !== "none";
    };

    const emailLike = (i) => {
      const n = (i.getAttribute("name") || "").toLowerCase();
      const id = (i.id || "").toLowerCase();
      const ac = (i.getAttribute("autocomplete") || "").toLowerCase();
      const ph = (i.getAttribute("placeholder") || "").toLowerCase();
      if (i.type === "password") return false;
      return (
        n === "session_key" ||
        id === "username" ||
        i.type === "email" ||
        ac.includes("email") ||
        ac.includes("username") ||
        ph.includes("email") ||
        ph.includes("phone")
      );
    };

    const user =
      inputs.find((i) => emailLike(i) && visible(i)) ||
      inputs.find((i) => i.type === "text" && visible(i)) ||
      inputs.find((i) => emailLike(i));
    const pass =
      inputs.find(
        (i) =>
          visible(i) &&
          (i.type === "password" ||
            (i.getAttribute("name") || "").toLowerCase() === "session_password" ||
            (i.id || "").toLowerCase() === "password")
      ) || inputs.find((i) => i.type === "password");

    if (!user || !pass) return null;

    const mark = (el, prefix) => {
      if (!el.getAttribute("data-puppeteer-login-id")) {
        el.setAttribute("data-puppeteer-login-id", `${prefix}-${Math.random().toString(36).slice(2)}`);
      }
      return `[data-puppeteer-login-id="${el.getAttribute("data-puppeteer-login-id")}"]`;
    };

    return { userSel: mark(user, "u"), passSel: mark(pass, "p") };
  });
}

async function fillLoginOnTarget(target, email, password) {
  const ids = await findLoginFieldSelectors(target);
  if (!ids) return false;

  await target.waitForSelector(ids.userSel, { visible: true, timeout: 15000 });
  await target.waitForSelector(ids.passSel, { visible: true, timeout: 15000 });

  await target.click(ids.userSel);
  await target.evaluate(
    (sel, v) => {
      const el = document.querySelector(sel);
      if (!el) return;
      const proto = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value");
      if (proto) proto.set.call(el, v);
      else el.value = v;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    },
    ids.userSel,
    email
  );

  await target.click(ids.passSel);
  await target.evaluate(
    (sel, v) => {
      const el = document.querySelector(sel);
      if (!el) return;
      const proto = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value");
      if (proto) proto.set.call(el, v);
      else el.value = v;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    },
    ids.passSel,
    password
  );

  return true;
}

async function tryLoginAllFrames(page, email, password) {
  await dismissCookieOrConsentBanners(page);
  await new Promise((r) => setTimeout(r, 800));

  const frames = page.frames();
  for (const frame of frames) {
    try {
      const ok = await fillLoginOnTarget(frame, email, password);
      if (ok) return { ok: true, target: frame };
    } catch {
      /* next frame */
    }
  }
  return { ok: false, target: page };
}

async function submitLogin(target) {
  const submitSelectors = [
    "button[type='submit']",
    "input[type='submit']",
    "[type='submit']",
    'button[aria-label*="Sign in"]',
    "button.btn__primary--large",
  ];
  for (const sel of submitSelectors) {
    try {
      await target.waitForSelector(sel, { visible: true, timeout: 6000 });
      await target.click(sel);
      return;
    } catch {
      /* next */
    }
  }
  await target.evaluate(() => {
    const form = document.querySelector("form") || document.body;
    const btn = form.querySelector("button[type='submit'], input[type='submit']");
    if (btn) btn.click();
    else throw new Error("No submit control found");
  });
}

/**
 * Try to fill the post composer on a Page or Frame (main feed or iframe).
 * All DOM logic runs inside the browser (incl. shadow roots). Scores editors so we skip the global search bar.
 */
async function tryFillComposerInTarget(target, text) {
  try {
    return await target.evaluate((postText) => {
      const collectComposerTargets = () => {
        const out = [];
        const seen = new Set();
        const visit = (root) => {
          if (!root) return;
          root.querySelectorAll("[contenteditable='true'], [contenteditable='']").forEach((el) => {
            if (el.isContentEditable && !seen.has(el)) {
              seen.add(el);
              out.push(el);
            }
          });
          root.querySelectorAll("textarea").forEach((el) => {
            if (!seen.has(el)) {
              seen.add(el);
              out.push(el);
            }
          });
          root.querySelectorAll("*").forEach((el) => {
            if (el.shadowRoot) visit(el.shadowRoot);
          });
        };
        visit(document);
        return out;
      };

      const visible = (el) => {
        const r = el.getBoundingClientRect();
        const st = window.getComputedStyle(el);
        return (
          r.width >= 2 &&
          r.height >= 2 &&
          st.visibility !== "hidden" &&
          st.display !== "none" &&
          Number(st.opacity) > 0
        );
      };

      const isGlobalSearch = (el) => {
        const id = (el.id || "").toLowerCase();
        const cls = (el.className || "").toString().toLowerCase();
        const ar = (el.getAttribute("aria-label") || "").toLowerCase();
        const ph = (el.getAttribute("placeholder") || "").toLowerCase();
        if (id.includes("search") || cls.includes("search-typeahead") || cls.includes("typeahead")) return true;
        if (cls.includes("global-nav") && cls.includes("search")) return true;
        if (ar.includes("search") && !ar.includes("post")) return true;
        if (ph.includes("search")) return true;
        return false;
      };

      const scoreEditor = (el) => {
        let s = 0;
        let node = el;
        for (let d = 0; d < 8 && node; d++, node = node.parentElement) {
          const c = (node.className || "").toString().toLowerCase();
          const tid = (node.getAttribute("data-test-id") || "").toLowerCase();
          const role = node.getAttribute?.("role") || "";
          if (tid.includes("share") || tid.includes("composer")) s += 8;
          if (c.includes("share-") || c.includes("composer") || c.includes("ql-editor") || c.includes("ql-container"))
            s += 6;
          if (c.includes("feed-shared") || c.includes("share-box") || c.includes("share-creation")) s += 5;
          if (role === "dialog" || role === "textbox") s += 4;
          if (c.includes("artdeco-modal")) s += 3;
        }
        const ph = (
          el.getAttribute("data-placeholder") ||
          el.getAttribute("aria-label") ||
          ""
        ).toLowerCase();
        if (ph.includes("talk") || ph.includes("what") || ph.includes("share")) s += 10;
        if ((el.className || "").toString().includes("ql-editor")) s += 8;
        return s;
      };

      const candidates = collectComposerTargets()
        .filter((el) => visible(el) && !isGlobalSearch(el))
        .map((el) => ({ el, score: scoreEditor(el) }));

      candidates.sort((a, b) => b.score - a.score);
      const topScore = candidates[0]?.score ?? 0;
      if (topScore === 0 && candidates.length > 1) {
        candidates.sort((a, b) => a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top);
      }
      const best = candidates[0]?.el;
      if (!best) return false;

      best.scrollIntoView({ block: "center", inline: "nearest" });
      best.focus();
      best.click();

      if (best.tagName === "TEXTAREA" || best.tagName === "INPUT") {
        const v = Object.getOwnPropertyDescriptor(
          best.tagName === "TEXTAREA"
            ? window.HTMLTextAreaElement.prototype
            : window.HTMLInputElement.prototype,
          "value"
        );
        if (v) v.set.call(best, postText);
        else best.value = postText;
        best.dispatchEvent(new Event("input", { bubbles: true }));
        best.dispatchEvent(new Event("change", { bubbles: true }));
        return true;
      }

      const range = document.createRange();
      range.selectNodeContents(best);
      range.collapse(true);
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }

      if (!document.execCommand("insertText", false, postText)) {
        best.textContent = postText;
      }
      best.dispatchEvent(
        new InputEvent("beforeinput", { bubbles: true, inputType: "insertText", data: postText })
      );
      best.dispatchEvent(
        new InputEvent("input", { bubbles: true, inputType: "insertText", data: postText })
      );
      best.dispatchEvent(new Event("change", { bubbles: true }));
      return true;
    }, text);
  } catch {
    return false;
  }
}

async function fillPostEditor(page, text) {
  await page
    .waitForFunction(
      () => {
        const out = [];
        const visit = (root) => {
          if (!root) return;
          root.querySelectorAll("[contenteditable='true']").forEach((el) => out.push(el));
          root.querySelectorAll("*").forEach((el) => {
            if (el.shadowRoot) visit(el.shadowRoot);
          });
        };
        visit(document);
        const hasEditable = out.some((el) => {
          const r = el.getBoundingClientRect();
          return r.width >= 2 && r.height >= 2;
        });
        const hasTextarea = Array.from(document.querySelectorAll("textarea")).some((el) => {
          const r = el.getBoundingClientRect();
          const c = (el.className || "").toString().toLowerCase();
          return r.width >= 2 && r.height >= 2 && (c.includes("share") || c.includes("composer"));
        });
        return hasEditable || hasTextarea;
      },
      { timeout: 25000, polling: 200 }
    )
    .catch(() => {});

  for (let i = 0; i < 5; i++) {
    if (await tryFillComposerInTarget(page, text)) return;
    await new Promise((r) => setTimeout(r, 700));
  }

  for (const frame of page.frames()) {
    if (frame === page.mainFrame()) continue;
    try {
      if (await tryFillComposerInTarget(frame, text)) return;
    } catch {
      /* cross-origin iframe */
    }
  }

  await page.screenshot({ path: "composer_editor_not_found.png", fullPage: true });
  throw new Error(
    "Post composer editor not found. Try scrolling the feed so “Start a post” is visible, or LinkedIn changed the composer."
  );
}

async function clickPublishInPageOrFrames(page) {
  const tryTarget = async (target) => {
    const selectors = [
      "button.share-actions__primary-action",
      'button[aria-label="Post"]',
      'button[aria-label*="Post"]',
      ".share-box_actions button.artdeco-button--primary",
      'button[data-control-name="share.post"]',
    ];
    for (const sel of selectors) {
      try {
        await target.waitForSelector(sel, { visible: true, timeout: 4000 });
        await target.click(sel);
        return true;
      } catch {
        /* next */
      }
    }
    return target.evaluate(() => {
      const dialog =
        document.querySelector('[role="dialog"]') ||
        document.querySelector(".artdeco-modal") ||
        document.body;
      const buttons = Array.from(dialog.querySelectorAll("button"));
      const post = buttons.find((b) => {
        const t = (b.innerText || "").trim();
        const ar = (b.getAttribute("aria-label") || "").toLowerCase();
        return /^post$/i.test(t) || ar === "post" || (ar.includes("post") && !ar.includes("repost"));
      });
      if (!post) return false;
      post.click();
      return true;
    });
  };

  if (await tryTarget(page)) return true;
  for (const frame of page.frames()) {
    if (frame === page.mainFrame()) continue;
    try {
      if (await tryTarget(frame)) return true;
    } catch {
      /* skip */
    }
  }
  return false;
}

export const postLinkedIn = async (postText) => {
  const email = process.env.LINKEDIN_EMAIL;
  const password = process.env.LINKEDIN_PASSWORD;

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: false,
      slowMo: 50,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
    );
    await page.setExtraHTTPHeaders({ "Accept-Language": "en-US,en;q=0.9" });

    // 1. Login
    console.log("Navigating to login...");
    await page.goto("https://www.linkedin.com/login", {
      waitUntil: "load",
      timeout: 90000,
    });

    await new Promise((r) => setTimeout(r, 2500));
    await dismissCookieOrConsentBanners(page);

    console.log("Typing credentials...");
    let login = await tryLoginAllFrames(page, email, password);

    if (!login.ok) {
      await new Promise((r) => setTimeout(r, 1500));
      const userSelectors = [
        "#username",
        'input[name="session_key"]',
        'input[id="username"]',
        'input[type="text"][autocomplete="username"]',
        'input[autocomplete="email"]',
        'input[autocomplete="username"]',
        'input[type="email"]',
        'input[placeholder*="Email"]',
        'input[placeholder*="Phone"]',
        'input[placeholder*="email"]',
      ];
      const passSelectors = [
        "#password",
        'input[name="session_password"]',
        'input[id="password"]',
        'input[type="password"]',
      ];
      try {
        const userSel = await waitForFirstSelector(page, userSelectors, { timeout: 35000 });
        const passSel = await waitForFirstSelector(page, passSelectors, { timeout: 35000 });
        await clearAndType(page, userSel, email);
        await clearAndType(page, passSel, password);
        login = { ok: true, target: page };
      } catch (e) {
        await page.screenshot({ path: "login_fields_not_found.png", fullPage: true });
        throw new Error(
          `Could not find LinkedIn login fields (iframe, cookie wall, or checkpoint). ${e.message}`
        );
      }
    }

    console.log("Submitting login...");
    await submitLogin(login.target);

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

    // 3. Open "Start a post" (evaluateHandle returns JSHandle — it has no .click(); use DOM click or asElement())
    console.log("Opening post modal...");
    const openComposer = async () => {
      // Prefer aria-label (stable); LinkedIn puts label on the button even when text is in a child span.
      const ariaSelectors = [
        'button[aria-label="Start a post"]',
        'button[aria-label*="Start a post"]',
        '[role="button"][aria-label*="Start a post"]',
      ];
      for (const sel of ariaSelectors) {
        try {
          await page.waitForSelector(sel, { visible: true, timeout: 8000 });
          await page.$eval(sel, (node) => node.scrollIntoView({ block: "center", inline: "nearest" }));
          await page.click(sel);
          return true;
        } catch {
          /* try next */
        }
      }
      return page.evaluate(() => {
        const nodes = Array.from(
          document.querySelectorAll("button, [role='button'], .share-box-feed-entry button")
        );
        const el = nodes.find((n) =>
          /start a post/i.test((n.innerText || n.textContent || "").trim())
        );
        if (!el) return false;
        el.scrollIntoView({ block: "center", inline: "nearest" });
        el.click();
        return true;
      });
    };

    const opened = await openComposer();
    if (!opened) {
      await page.screenshot({ path: "start_post_not_found.png" });
      throw new Error(
        'Could not find "Start a post" — UI may have changed or feed did not finish loading.'
      );
    }

    await new Promise((r) => setTimeout(r, 3500));

    // 4. Fill composer (scored contenteditable; shadow DOM + iframes; no role=dialog required)
    console.log("Typing post content...");
    await fillPostEditor(page, postText);

    // 5. Publish (same frame or iframe as composer)
    console.log("Clicking post button...");
    const published = await clickPublishInPageOrFrames(page);
    if (!published) {
      await page.screenshot({ path: "post_modal_error.png" });
      throw new Error("Could not find the Post button in the composer.");
    }

    // 6. Done
    console.log("Waiting for confirmation...");
    await new Promise((r) => setTimeout(r, 5000));

    return true;
  } catch (error) {
    console.error("LinkedIn post failed:", error.message);
    return false;
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
  }
};
