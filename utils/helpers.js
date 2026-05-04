export const validateTagName = (name) => {
  if (!name || name.trim().length === 0) return "Name is required";
  if (name.length > 20) return "Too long";
  return null;
};

export const generateTagData = (prefix = "Tag") => {
  const timestamp = Date.now();
  // Додаємо випадкове число, щоб уникнути дублікатів при швидкому виконанні
  const randomSuffix = Math.floor(Math.random() * 1000);

  return {
    name: `${prefix}_${timestamp}_${randomSuffix}`,
    color:
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0"),
  };
};
