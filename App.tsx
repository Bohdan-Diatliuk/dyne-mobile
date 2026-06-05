import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { ThemeProvider, useTheme } from "./src/context/ThemeContext";
import AppNavigator from "./src/navigation/AppNavigator";

function Root() {
    const { theme } = useTheme();
    return (
        <NavigationContainer>
            <StatusBar style={theme === "dark" ? "light" : "dark"} />
            <AppNavigator />
        </NavigationContainer>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <Root />
        </ThemeProvider>
    );
}
