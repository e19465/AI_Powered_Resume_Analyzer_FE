import { AppSettings, LOCAL_STORAGE_KEYS } from "@/constants/shared";

export function getTheme(): string {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    return (
      localStorage.getItem(LOCAL_STORAGE_KEYS.SELECTED_THEME) ||
      AppSettings.DEFAULT_THEME
    );
  }
  return AppSettings.DEFAULT_THEME;
}

export function setTheme(theme: string): void {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    localStorage.setItem(LOCAL_STORAGE_KEYS.SELECTED_THEME, theme);
  }
}
