function flatten(input, result) {
  if (!input) return;
  if (typeof input === "string" || typeof input === "number") {
    result.push(String(input));
    return;
  }
  if (Array.isArray(input)) {
    input.forEach((item) => flatten(item, result));
    return;
  }
  if (typeof input === "object") {
    Object.entries(input).forEach(([key, value]) => {
      if (value) result.push(key);
    });
  }
}

export function cn(...inputs) {
  const result = [];
  inputs.forEach((input) => flatten(input, result));
  return result.join(" ");
}
