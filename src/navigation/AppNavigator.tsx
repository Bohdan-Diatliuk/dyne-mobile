import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Compass, Home, MessageCircle, User } from "lucide-react-native";
import { useTheme } from "../context/ThemeContext";
import HomeScreen from "../screens/HomeScreen";
import CreatePostScreen from "../screens/CreatePostScreen";
import UserProfileScreen from "../screens/UserProfileScreen";
import ExploreScreen from "../screens/ExploreScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { RootTabParamList, HomeStackParamList } from "./types";
import MessagesScreen from "../screens/MessagesScreen";
import UsersScreen from "../screens/UsersScreen";

const Tab = createBottomTabNavigator<RootTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();

export default function AppNavigator() {
    const { colors } = useTheme();

    const headerOptions = {
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        headerShadowVisible: false,
    };

    function HomeStackNavigator() {
        return (
            <HomeStack.Navigator screenOptions={headerOptions}>
                <HomeStack.Screen name="Home" component={HomeScreen} options={{ title: "Feed" }} />
                <HomeStack.Screen name="CreatePost" component={CreatePostScreen} options={{ title: "New Post" }} />
                <HomeStack.Screen name="UserProfile" component={UserProfileScreen} options={{ title: "Profile" }} />
            </HomeStack.Navigator>
        );
    }
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.accent,
                tabBarInactiveTintColor: colors.muted,
                tabBarStyle: { backgroundColor: colors.tabBar, borderTopColor: colors.border },
            }}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeStackNavigator}
                options={{
                    title: "Home",
                    tabBarIcon: ({ color }) => <Home color={color} size={22} />,
                }}
            />
            <Tab.Screen 
                name="MessagesTab"
                component={MessagesScreen}
                options={{
                    title: "Messages",
                    tabBarIcon: ({ color }) => <MessageCircle color={color} size={22} />,
                }}
            />
            <Tab.Screen 
                name="UsersTab"
                component={UsersScreen}
                options={{
                    title: "Users",
                    tabBarIcon: ({ color }) => <User color={color} size={22} />,
                }}
            />
            <Tab.Screen
                name="ExploreTab"
                component={ExploreScreen}
                options={{
                    title: "Explore",
                    tabBarIcon: ({ color }) => <Compass color={color} size={22} />,
                }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileScreen}
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color }) => <User color={color} size={22} />,
                }}
            />
        </Tab.Navigator>
    );
}
