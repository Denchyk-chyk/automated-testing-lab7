import { jest } from "@jest/globals";
import { validateTagName } from "../../utils/helpers.js";

describe("Unit: validateTagName", () => {
  test("має повертати помилку для порожнього імені", () => {
    expect(validateTagName("")).toBe("Name is required");
  });

  test("має повертати помилку для занадто довгого імені (>20 символів)", () => {
    // Раніше було 41, але за логікою ми обмежуємо до 20
    expect(validateTagName("A".repeat(21))).toBe("Too long");
  });

  test("має повертати null для валідного імені", () => {
    expect(validateTagName("Urgent")).toBeNull();
  });

  test("має працювати з мінімально допустимою довжиною (1 символ)", () => {
    expect(validateTagName("A")).toBeNull();
  });

  test("має працювати з іменами, що містять цифри", () => {
    expect(validateTagName("Tag123")).toBeNull();
  });
});
