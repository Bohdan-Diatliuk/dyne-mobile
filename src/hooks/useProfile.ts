import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { UserProfile } from "../navigation/types";

const STORAGE_KEY = "user_profile";
const PLACEHOLDER = "https://ui-avatars.com/api/?name=User&size=128&background=6C63FF&color=fff";

export function useProfile() {
    const [profile, setProfile] = useState<UserProfile>({ nick: "User", bio: "", photo: null });

    useEffect(() => {
        AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
            if (!raw) return;
            const saved = JSON.parse(raw);
            setProfile({
                nick: saved.nick || "User",
                bio: saved.bio || "",
                photo: saved.photo || null,
            });
        });
    }, []);

    const avatarUri = profile.photo ?? PLACEHOLDER;

    return { profile, avatarUri };
}
