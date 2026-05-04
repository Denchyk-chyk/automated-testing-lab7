import { jest } from "@jest/globals";
import { generateTagData } from "../../utils/helpers.js";

describe("Component Testing: Helpers", () => {
  test("generateTagData має повертати об'єкт з властивостями name та color", () => {
    const data = generateTagData();
    expect(data).toHaveProperty("name");
    expect(data).toHaveProperty("color");
  });

  test("назва тегу має містити часову мітку (timestamp)", () => {
    const data = generateTagData("Test");
    expect(data.name).toMatch(/^Test_\d+/);
  });

  test("колір має бути валідним HEX-кодом", () => {
    const data = generateTagData();
    // Перевірка на формат #RRGGBB
    expect(data.color).toMatch(/^#[0-9a-fA-F]{6}$/);
  });

  test("функція має працювати без передачі аргументів (default prefix)", () => {
    const data = generateTagData();
    expect(data.name).toContain("Tag_");
  });

  test("кожна генерація має створювати унікальне ім'я", () => {
    const data1 = generateTagData();
    const data2 = generateTagData();
    expect(data1.name).not.toBe(data2.name);
  });
});
