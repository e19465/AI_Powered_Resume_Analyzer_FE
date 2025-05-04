import { AppSettings } from "@/constants/shared";
import { getSelectedTheme, setSelectedTheme } from "@/utils/localStorage";
///////////////////////////////////////////////////////////////

export function getTheme(): string {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    return getSelectedTheme() || AppSettings.DEFAULT_THEME;
  }
  return AppSettings.DEFAULT_THEME;
}

export function setTheme(theme: string): void {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    setSelectedTheme(theme);
  }
}
