import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
import { Colors, Theme, getColors } from "../theme";

const THEME_KEY = "app_theme";

interface ThemeContextValue {
    theme: Theme;
    colors: Colors;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
    theme: "light",
    colors: getColors("light"),
    toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>("light");

    useEffect(() => {
        AsyncStorage.getItem(THEME_KEY).then((saved) => {
            if (saved === "dark" || saved === "light") setTheme(saved);
        });
    }, []);

    function toggleTheme() {
        const next: Theme = theme === "light" ? "dark" : "light";
        setTheme(next);
        AsyncStorage.setItem(THEME_KEY, next);
    }

    return (
        <ThemeContext.Provider value={{ theme, colors: getColors(theme), toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
