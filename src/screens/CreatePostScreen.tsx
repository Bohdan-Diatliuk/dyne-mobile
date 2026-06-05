import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { HomeStackParamList, Post } from "../navigation/types";

const POSTS_KEY = "user_posts";

type Props = NativeStackScreenProps<HomeStackParamList, "CreatePost">;

export default function CreatePostScreen({ navigation }: Props) {
    const { colors } = useTheme();
    const [text, setText] = useState("");
    const [image, setImage] = useState<string | null>(null);

    async function pickImage() {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== "granted") {
            Alert.alert("Permission required", "Allow access to your photo library.");
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: "images",
            allowsEditing: true,
            quality: 0.8,
        });
        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    }

    async function submit() {
        if (!text.trim() && !image) {
            Alert.alert("Empty post", "Add some text or a photo.");
            return;
        }
        const raw = await AsyncStorage.getItem(POSTS_KEY);
        const posts: Post[] = raw ? JSON.parse(raw) : [];
        const newPost: Post = {
            id: Date.now().toString(),
            text: text.trim(),
            image: image ?? undefined,
            createdAt: Date.now(),
        };
        await AsyncStorage.setItem(POSTS_KEY, JSON.stringify([newPost, ...posts]));
        navigation.goBack();
    }

    return (
        <KeyboardAvoidingView style={[{ flex: 1 }, { backgroundColor: colors.background }]} behavior={Platform.OS === "ios" ? "padding" : undefined}>
            <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]} keyboardShouldPersistTaps="handled">
                <TextInput
                    style={[styles.textInput, { color: colors.text, borderColor: colors.border, backgroundColor: colors.input }]}
                    placeholder="What's on your mind?"
                    placeholderTextColor={colors.muted}
                    value={text}
                    onChangeText={setText}
                    multiline
                    autoFocus
                />

                {image && (
                    <View style={styles.imagePreviewWrapper}>
                        <Image source={{ uri: image }} style={styles.imagePreview} />
                        <TouchableOpacity style={styles.removeImage} onPress={() => setImage(null)}>
                            <Text style={styles.removeImageText}>✕</Text>
                        </TouchableOpacity>
                    </View>
                )}

                <TouchableOpacity style={[styles.photoButton, { borderColor: colors.border }]} onPress={pickImage}>
                    <Text style={[styles.photoButtonText, { color: colors.subtext }]}>📷  Add photo</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.submitButton, { backgroundColor: colors.accent }]} onPress={submit}>
                    <Text style={styles.submitButtonText}>Post</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        gap: 16,
    },
    textInput: {
        fontSize: 16,
        minHeight: 120,
        textAlignVertical: "top",
        borderWidth: 1,
        borderRadius: 14,
        padding: 14,
    },
    imagePreviewWrapper: {
        position: "relative",
        alignSelf: "stretch",
    },
    imagePreview: {
        width: "100%",
        height: 200,
        borderRadius: 14,
    },
    removeImage: {
        position: "absolute",
        top: 8,
        right: 8,
        backgroundColor: "rgba(0,0,0,0.5)",
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
    },
    removeImageText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "600",
    },
    photoButton: {
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
        alignItems: "center",
    },
    photoButtonText: {
        fontSize: 15,
    },
    submitButton: {
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: "center",
    },
    submitButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});
