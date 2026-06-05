import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCallback, useState } from "react";
import {
    Dimensions,
    FlatList,
    Image,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useProfile } from "../hooks/useProfile";
import { HomeStackParamList, Post } from "../navigation/types";

const POSTS_KEY = "user_posts";
const SCREEN_WIDTH = Dimensions.get("window").width;
const GRID_ITEM_SIZE = (SCREEN_WIDTH - 4) / 3;

type Props = NativeStackScreenProps<HomeStackParamList, "UserProfile">;

function GridItem({ post }: { post: Post }) {
    const { colors } = useTheme();
    if (post.image) {
        return <Image source={{ uri: post.image }} style={styles.gridImage} />;
    }
    return (
        <View style={[styles.gridImage, styles.gridTextCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.gridText, { color: colors.accent }]} numberOfLines={4}>{post.text}</Text>
        </View>
    );
}

function ProfileHeader({ nick, bio, avatarUri, postCount }: {
    nick: string;
    bio: string;
    avatarUri: string;
    postCount: number;
}) {
    const { colors } = useTheme();
    return (
        <View style={styles.header}>
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
            <View style={styles.stats}>
                <View style={styles.statItem}>
                    <Text style={[styles.statNumber, { color: colors.text }]}>{postCount}</Text>
                    <Text style={[styles.statLabel, { color: colors.muted }]}>Posts</Text>
                </View>
            </View>
            <Text style={[styles.nick, { color: colors.text }]}>{nick || "User"}</Text>
            {bio ? <Text style={[styles.bio, { color: colors.subtext }]}>{bio}</Text> : null}
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
        </View>
    );
}

export default function UserProfileScreen({}: Props) {
    const { colors } = useTheme();
    const { profile, avatarUri } = useProfile();
    const [posts, setPosts] = useState<Post[]>([]);

    useFocusEffect(
        useCallback(() => {
            AsyncStorage.getItem(POSTS_KEY).then((raw) => {
                setPosts(raw ? JSON.parse(raw) : []);
            });
        }, [])
    );

    return (
        <FlatList
            data={posts}
            keyExtractor={(item) => item.id}
            numColumns={3}
            ListHeaderComponent={
                <ProfileHeader
                    nick={profile.nick}
                    bio={profile.bio}
                    avatarUri={avatarUri}
                    postCount={posts.length}
                />
            }
            renderItem={({ item }) => <GridItem post={item} />}
            ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
            columnWrapperStyle={styles.row}
            contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
            style={{ backgroundColor: colors.background }}
            ListEmptyComponent={
                <View style={styles.empty}>
                    <Text style={[styles.emptyText, { color: colors.muted }]}>No posts yet.</Text>
                </View>
            }
        />
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 20,
        paddingBottom: 8,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginBottom: 10,
    },
    stats: {
        position: "absolute",
        top: 28,
        left: 120,
        flexDirection: "row",
        gap: 24,
    },
    statItem: {
        alignItems: "center",
    },
    statNumber: {
        fontSize: 18,
        fontWeight: "700",
    },
    statLabel: {
        fontSize: 12,
    },
    nick: {
        fontSize: 15,
        fontWeight: "700",
        marginBottom: 4,
    },
    bio: {
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 8,
    },
    divider: {
        height: 1,
        marginTop: 12,
    },
    row: {
        gap: 2,
    },
    gridImage: {
        width: GRID_ITEM_SIZE,
        height: GRID_ITEM_SIZE,
    },
    gridTextCard: {
        justifyContent: "center",
        padding: 8,
    },
    gridText: {
        fontSize: 11,
        lineHeight: 16,
    },
    empty: {
        alignItems: "center",
        paddingTop: 60,
    },
    emptyText: {
        fontSize: 14,
    },
});
