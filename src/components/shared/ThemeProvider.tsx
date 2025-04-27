"use client";

import { useEffect } from "react";
import { getTheme } from "@/utils/theme";

const ThemeProvider = () => {
  useEffect(() => {
    const theme = getTheme();
    document.documentElement.setAttribute("data-theme", theme);
  }, []);

  return null;
};

export default ThemeProvider;
