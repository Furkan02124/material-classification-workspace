import "@testing-library/jest-dom/vitest";
import { beforeEach, vi } from "vitest";
import i18n from "../i18n/i18n";

vi.mock("@siemens/ix-react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@siemens/ix-react")>();

  const mocks = await import("./mocks/siemensIxReact");

  return {
    ...actual,
    ...mocks,
  };
});

beforeEach(async () => {
  localStorage.setItem("language", "en");
  await i18n.changeLanguage("en");
});
