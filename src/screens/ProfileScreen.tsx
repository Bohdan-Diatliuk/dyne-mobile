import { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function ProfileScreen() {
    const [nick, setNick] = useState("");
    const [bio, setBio] = useState("");

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.avatarWrapper}>
                <Image
                    source={{ uri: "https://ui-avatars.com/api/?name=User&size=128&background=6C63FF&color=fff" }}
                    style={styles.avatar}
                />
                <TouchableOpacity style={styles.avatarButton}>
                    <Text style={styles.avatarButtonText}>Change photo</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.form}>
                <Text style={styles.label}>Nickname</Text>
                <TextInput
                    style={styles.input}
                    placeholder="@username"
                    placeholderTextColor="#aaa"
                    value={nick}
                    onChangeText={setNick}
                    autoCapitalize="none"
                />

                <Text style={styles.label}>About me</Text>
                <TextInput
                    style={[styles.input, styles.textarea]}
                    placeholder="Tell something about yourself..."
                    placeholderTextColor="#aaa"
                    value={bio}
                    onChangeText={setBio}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                />
            </View>

            <TouchableOpacity style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        alignItems: "center",
        paddingVertical: 55,
        paddingHorizontal: 24,
        backgroundColor: "#fff",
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
        borderColor: "#6C63FF",
    },
    avatarButtonText: {
        color: "#6C63FF",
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
    saveButton: {
        marginTop: 32,
        width: "100%",
        backgroundColor: "#6C63FF",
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
