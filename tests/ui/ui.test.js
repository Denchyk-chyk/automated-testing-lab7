import puppeteer from "puppeteer";

describe("UI Testing: Tags Page with Auth", () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: false,
      ignoreHTTPSErrors: true,
      args: ["--no-sandbox"],
    });
    page = await browser.newPage();

    // 1. Переходимо на сторінку логіну
    await page.goto("https://localhost:7049", {
      waitUntil: "networkidle0",
    });

    // 2. Вводимо дані (заміни селектори #Email та #Password на свої реальні ID)
    await page.type("#UserName", "admin");
    await page.type("#Password", "user_admin");

    // 3. Тиснемо кнопку входу та чекаємо завантаження наступної сторінки
    await Promise.all([
      page.click('button[type="submit"]'),
      page.waitForNavigation({ waitUntil: "networkidle0" }),
    ]);
  });

  afterAll(async () => {
    if (browser) await browser.close();
  });

  test("Після логіну сторінка тегів має відображати 'Add New Tag'", async () => {
    await page.goto("https://localhost:7049/Tags/All");

    // Чекаємо на контейнер, який з'являється лише в авторизованих користувачів
    await page.waitForSelector(".card-body", { timeout: 5000 });

    const content = await page.content();
    expect(content).toContain("Add New Tag");
  });

  test("У списку має відображатися хоча б один тег із кнопкою Edit", async () => {
    await page.goto("https://localhost:7049/Tags/All");

    // Чекаємо на появу кнопки Edit (яку ми бачили в твоєму HTML)
    await page.waitForSelector("a.btn-outline-light.btn-sm", { timeout: 5000 });

    // Перевіряємо текст кнопки
    const buttonText = await page.$eval("a.btn-outline-light.btn-sm", (el) =>
      el.textContent.trim(),
    );
    expect(buttonText).toBe("Edit");
  });

  test("Картка тегу повинна мати білий колір тексту (клас text-white)", async () => {
    await page.goto("https://localhost:7049/Tags/All");

    // Отримуємо колір тексту заголовка тегу
    const textColor = await page.evaluate(() => {
      const title = document.querySelector(".card-title");
      return window.getComputedStyle(title).color;
    });

    // rgb(255, 255, 255) — це білий колір, який дає клас text-white
    expect(textColor).toBe("rgb(255, 255, 255)");
  });
});
