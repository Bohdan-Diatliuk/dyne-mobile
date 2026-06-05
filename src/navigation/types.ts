export type RootTabParamList = {
    HomeTab: undefined;
    ExploreTab: undefined;
    ProfileTab: undefined;
    MessagesTab: undefined;
    UsersTab: undefined;
};

export type HomeStackParamList = {
    Home: undefined;
    CreatePost: undefined;
    UserProfile: { userId: string };
};

export type UserProfile = {
    nick: string;
    bio: string;
    photo: string | null;
};

export type Post = {
    id: string;
    text: string;
    image?: string;
    createdAt: number;
};
