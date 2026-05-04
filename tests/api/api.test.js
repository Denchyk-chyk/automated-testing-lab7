import { jest } from "@jest/globals";
import axios from "axios";
import { generateTagData } from "../../utils/helpers.js";

const apiClient = axios.create({
  baseURL: "http://localhost:5080/api",
  validateStatus: () => true,
});

describe("API Тестування Тегів (TagModel)", () => {
  let createdTagId;
  const testData = generateTagData("API");

  it("має створити новий тег (POST)", async () => {
    // Виправляємо типи даних згідно з логами сервера:
    // isAssigned тепер число 0, а не false
    const payload = {
      name: testData.name,
      color: testData.color,
      isAssigned: 0,
    };

    const res = await apiClient.post("/Tags", payload);

    if (res.status === 400) {
      console.error(
        "Validation Error Details:",
        JSON.stringify(res.data, null, 2),
      );
    }

    expect([200, 201]).toContain(res.status);

    // Зберігаємо ID. Якщо в респонсі приходить велика літера 'Id', axios це підхопить
    createdTagId = res.data.id || res.data.Id;
    expect(createdTagId).toBeDefined();
  });

  it("має повернути список усіх тегів (GET)", async () => {
    const res = await apiClient.get("/Tags");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);
  });

  it("має повернути тег за його ідентифікатором (GET)", async () => {
    expect(createdTagId).toBeDefined();
    const res = await apiClient.get(`/Tags/${createdTagId}`);
    expect(res.status).toBe(200);
    // Перевіряємо ID (може бути res.data.id або res.data.Id)
    const receivedId = res.data.id || res.data.Id;
    expect(receivedId).toBe(createdTagId);
  });

  it("має оновити дані тегу (PUT)", async () => {
    expect(createdTagId).toBeDefined();
    const res = await apiClient.put(`/Tags/${createdTagId}`, {
      id: createdTagId,
      name: "Updated_" + testData.name,
      color: "#333333",
      isAssigned: 1, // Змінюємо на 1 (призначено)
    });

    expect([200, 204]).toContain(res.status);
  });

  it("має видалити тег (DELETE)", async () => {
    expect(createdTagId).toBeDefined();
    const res = await apiClient.delete(`/Tags/${createdTagId}`);
    expect([200, 204, 202]).toContain(res.status);

    const checkRes = await apiClient.get(`/Tags/${createdTagId}`);
    expect(checkRes.status).toBe(404);
  });
});
