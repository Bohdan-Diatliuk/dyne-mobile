import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";

const PLACEHOLDER = "https://ui-avatars.com/api/?name=User&size=128&background=6C63FF&color=fff";
const STORAGE_KEY = "user_profile";

export default function ProfileScreen() {
    const { theme, colors, toggleTheme } = useTheme();
    const [nick, setNick] = useState("");
    const [bio, setBio] = useState("");
    const [photo, setPhoto] = useState<string | null>(null);

    useEffect(() => {
        AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
            if (!raw) return;
            const saved = JSON.parse(raw);
            setNick(saved.nick ?? "");
            setBio(saved.bio ?? "");
            setPhoto(saved.photo ?? null);
        });
    }, []);

    async function pickImage() {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== "granted") {
            Alert.alert("Permission required", "Allow access to your photo library to change the avatar.");
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: "images",
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });
        if (!result.canceled) {
            setPhoto(result.assets[0].uri);
        }
    }

    async function save() {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ nick, bio, photo }));
        Alert.alert("Saved", "Profile updated successfully.");
    }

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.avatarWrapper}>
                <Image
                    source={{ uri: photo ?? PLACEHOLDER }}
                    style={styles.avatar}
                />
                <TouchableOpacity style={[styles.avatarButton, { borderColor: colors.accent }]} onPress={pickImage}>
                    <Text style={[styles.avatarButtonText, { color: colors.accent }]}>Change photo</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.form}>
                <Text style={[styles.label, { color: colors.subtext }]}>Nickname</Text>
                <TextInput
                    style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.input }]}
                    placeholder="@username"
                    placeholderTextColor={colors.muted}
                    value={nick}
                    onChangeText={setNick}
                    autoCapitalize="none"
                />

                <Text style={[styles.label, { color: colors.subtext }]}>About me</Text>
                <TextInput
                    style={[styles.input, styles.textarea, { color: colors.text, borderColor: colors.border, backgroundColor: colors.input }]}
                    placeholder="Tell something about yourself..."
                    placeholderTextColor={colors.muted}
                    value={bio}
                    onChangeText={setBio}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                />
            </View>

            <View style={[styles.themeRow, { borderColor: colors.border, backgroundColor: colors.card }]}>
                <Text style={[styles.themeLabel, { color: colors.text }]}>
                    {theme === "dark" ? "Dark mode" : "Light mode"}
                </Text>
                <Switch
                    value={theme === "dark"}
                    onValueChange={toggleTheme}
                    trackColor={{ false: colors.border, true: colors.accent }}
                    thumbColor={colors.background}
                />
            </View>

            <TouchableOpacity style={[styles.saveButton, { backgroundColor: colors.accent }]} onPress={save}>
                <Text style={[styles.saveButtonText, { color: colors.background }]}>Save</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        alignItems: "center",
        paddingTop: 55,
        paddingHorizontal: 24,
    },
    avatarWrapper: {
        alignItems: "center",
        marginBottom: 32,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
    },
    avatarButton: {
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#121212",
    },
    avatarButtonText: {
        color: "#121212",
        fontSize: 13,
        fontWeight: "500",
    },
    form: {
        width: "100%",
        gap: 6,
    },
    label: {
        fontSize: 13,
        fontWeight: "600",
        color: "#555",
        marginBottom: 2,
        marginTop: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: "#E0E0E0",
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: "#333",
        backgroundColor: "#FAFAFA",
    },
    textarea: {
        height: 100,
        paddingTop: 12,
    },
    themeRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        marginTop: 28,
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 12,
        borderWidth: 1,
    },
    themeLabel: {
        fontSize: 15,
        fontWeight: "500",
    },
    saveButton: {
        marginTop: 16,
        width: "100%",
        backgroundColor: "#121212",
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: "center",
    },
    saveButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});
