import { useMemo } from "react";
import themes from "@/themes";

function useDailyTheme() {
  const theme = useMemo(() => {
    const now = new Date();

    const today = Math.floor(
      Date.UTC(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
      ) / 86400000
    );

    const themeIndex = today % themes.length;

    return themes[8];
  }, []);

  return theme;
}

export default useDailyTheme;
