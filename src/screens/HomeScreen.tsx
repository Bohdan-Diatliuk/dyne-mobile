import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCallback, useState } from "react";
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useProfile } from "../hooks/useProfile";
import { HomeStackParamList, Post } from "../navigation/types";

const POSTS_KEY = "user_posts";
const CURRENT_USER_ID = "me";

type Props = NativeStackScreenProps<HomeStackParamList, "Home">;

function PostCard({ post, onAuthorPress }: { post: Post; onAuthorPress: () => void }) {
    const { colors } = useTheme();
    const { profile, avatarUri } = useProfile();
    const date = new Date(post.createdAt).toLocaleDateString("uk-UA", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
    });

    return (
        <View style={[styles.card, { backgroundColor: colors.card }]}>
            <TouchableOpacity style={styles.cardHeader} onPress={onAuthorPress}>
                <Image source={{ uri: avatarUri }} style={styles.avatar} />
                <View>
                    <Text style={[styles.nick, { color: colors.text }]}>{profile.nick || "User"}</Text>
                    <Text style={[styles.cardDate, { color: colors.muted }]}>{date}</Text>
                </View>
            </TouchableOpacity>
            {post.image && <Image source={{ uri: post.image }} style={styles.cardImage} />}
            {post.text ? <Text style={[styles.cardText, { color: colors.text }]}>{post.text}</Text> : null}
        </View>
    );
}

export default function HomeScreen({ navigation }: Props) {
    const { colors } = useTheme();
    const [posts, setPosts] = useState<Post[]>([]);

    useFocusEffect(
        useCallback(() => {
            AsyncStorage.getItem(POSTS_KEY).then((raw) => {
                setPosts(raw ? JSON.parse(raw) : []);
            });
        }, [])
    );

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <FlatList
                data={posts}
                keyExtractor={(item) => item.id}
                style={{ backgroundColor: colors.background }}
                renderItem={({ item }) => (
                    <PostCard
                        post={item}
                        onAuthorPress={() => navigation.navigate("UserProfile", { userId: CURRENT_USER_ID })}
                    />
                )}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={[styles.emptyText, { color: colors.subtext }]}>No posts yet.</Text>
                        <Text style={[styles.emptyHint, { color: colors.muted }]}>Tap + to create your first post.</Text>
                    </View>
                }
            />

            <TouchableOpacity style={[styles.fab, { backgroundColor: colors.accent }]} onPress={() => navigation.navigate("CreatePost")}>
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    list: {
        padding: 16,
        gap: 12,
        flexGrow: 1,
    },
    card: {
        borderRadius: 16,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        padding: 12,
    },
    avatar: {
        width: 38,
        height: 38,
        borderRadius: 19,
    },
    nick: {
        fontSize: 14,
        fontWeight: "600",
    },
    cardDate: {
        fontSize: 11,
        marginTop: 1,
    },
    cardImage: {
        width: "100%",
        height: 220,
    },
    cardText: {
        fontSize: 15,
        lineHeight: 22,
        padding: 12,
    },
    empty: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 120,
        gap: 6,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: "600",
    },
    emptyHint: {
        fontSize: 13,
    },
    fab: {
        position: "absolute",
        bottom: 28,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#6C63FF",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 6,
    },
    fabText: {
        color: "#fff",
        fontSize: 28,
        lineHeight: 32,
    },
});
