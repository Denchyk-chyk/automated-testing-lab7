import { jest } from "@jest/globals";
import puppeteer from "puppeteer";

jest.setTimeout(60000);

describe("Todo App - Registration Scenario", () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--ignore-certificate-errors"],
    });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  it("Сценарій 1: Реєстрація нового користувача", async () => {
    const uniqueSuffix = Date.now();
    const uniqueUserName = `User_${uniqueSuffix}`;
    const uniqueEmail = `test_${uniqueSuffix}@example.com`;

    await page.goto("https://localhost:7049/Auth/Register", {
      waitUntil: "networkidle2",
    });

    await page.type("#UserName", uniqueUserName);
    await page.type("#Email", uniqueEmail);
    await page.type("#Password", "Password123!");
    await page.type("#ConfirmPassword", "Password123!");

    await Promise.all([
      page.click('button[type="submit"]'),
      page.waitForNavigation({ waitUntil: "networkidle2" }),
    ]);

    const currentUrl = page.url();
    console.log(`Зареєстровано користувача: ${uniqueUserName}`);
    expect(currentUrl).not.toContain("Register");
  });

  it("Сценарій 2: Створення списку завдань", async () => {
    await page.goto("https://localhost:7049/Lists/All", {
      waitUntil: "networkidle2",
    });

    await page.waitForSelector('a[href="/Lists/Create"]');
    await Promise.all([
      page.click('a[href="/Lists/Create"]'),
      page.waitForNavigation({ waitUntil: "networkidle2" }),
    ]);

    const testTitle = "University Project " + Date.now();
    await page.waitForSelector("#Title");
    await page.type("#Title", testTitle);
    await page.type("#Description", "Finish lab 6 before deadline");

    await Promise.all([
      page.click("button.btn-success"),
      page.waitForNavigation({ waitUntil: "networkidle2" }),
    ]);

    await page.waitForSelector(".card-title");
    const content = await page.content();
    expect(content).toContain(testTitle);
  });

  it("Сценарій 3: Редагування списку завдань", async () => {
    await page.goto(`https://localhost:7049/Lists/All`, {
      waitUntil: "networkidle2",
    });

    const editBtnSelector = 'a[href*="/Edit"]';
    await page.waitForSelector(editBtnSelector);

    await Promise.all([
      page.click(editBtnSelector),
      page.waitForNavigation({ waitUntil: "networkidle2" }),
    ]);

    await page.waitForSelector("#Title");

    await page.click("#Title", { clickCount: 3 });
    await page.keyboard.press("Backspace");

    const updatedTitle = "Updated List " + Date.now();
    await page.type("#Title", updatedTitle);

    const saveBtnSelector = "button.btn-primary";
    await page.waitForSelector(saveBtnSelector);

    await Promise.all([
      page.click(saveBtnSelector),
      page.waitForNavigation({ waitUntil: "networkidle2" }),
    ]);

    expect(page.url()).toContain("/Lists/All");

    await page.waitForSelector(".card-title");
    const pageContent = await page.content();
    expect(pageContent).toContain(updatedTitle);
  });
});
