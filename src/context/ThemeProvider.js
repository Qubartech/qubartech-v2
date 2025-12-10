"use client";
import { setCookie } from "cookies-next";
import { ThemeProvider, useTheme } from "next-themes";
import { useEffect } from "react";

export const THEME_COOKIE_KEY = "__theme__";

function AppThemeProvider({ children, ...props }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableColorScheme
      enableSystem
      storageKey={THEME_COOKIE_KEY}
      disableTransitionOnChange
      {...props}
    >
      <AppThemeProviderHelper />
      {children}
    </ThemeProvider>
  );
}

function AppThemeProviderHelper() {
  const { theme, resolvedTheme } = useTheme();

  useEffect(() => {
    const activeTheme = theme === "system" ? resolvedTheme : theme;
    if (!activeTheme) return;

    setCookie(THEME_COOKIE_KEY, activeTheme, {
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365),
      path: "/",
    });
  }, [theme, resolvedTheme]);

  return null;
}

export default AppThemeProvider;
