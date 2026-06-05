export type Theme = "light" | "dark";

export interface Colors {
    background: string;
    card: string;
    text: string;
    subtext: string;
    muted: string;
    border: string;
    input: string;
    tabBar: string;
    accent: string;
}

export const lightColors: Colors = {
    background: "#F5F5F5",
    card: "#fff",
    text: "#333",
    subtext: "#555",
    muted: "#aaa",
    border: "#E0E0E0",
    input: "#FAFAFA",
    tabBar: "#fff",
    accent: "#121212",
};

export const darkColors: Colors = {
    background: "#121212",
    card: "#1E1E1E",
    text: "#cac5c5",
    subtext: "#AAAAAA",
    muted: "#666",
    border: "#2E2E2E",
    input: "#2A2A2A",
    tabBar: "#1A1A1A",
    accent: "#F0F0F0",
};

export function getColors(theme: Theme): Colors {
    return theme === "dark" ? darkColors : lightColors;
}
