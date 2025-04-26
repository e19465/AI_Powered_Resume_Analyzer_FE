import { AppSettings, LocalStorageKeys } from "@/constants/shared";

export function getTheme(): string {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    return (
      localStorage.getItem(LocalStorageKeys.SELECTED_THEME) ||
      AppSettings.DEFAULT_THEME
    );
  }
  return AppSettings.DEFAULT_THEME;
}

export function setTheme(theme: string): void {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    localStorage.setItem(LocalStorageKeys.SELECTED_THEME, theme);
  }
}
