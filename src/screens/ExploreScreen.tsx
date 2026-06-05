import * as Location from "expo-location";
import { useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import MapView, { Marker, Region } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";

const DEFAULT_REGION: Region = {
    latitude: 10.4501,
    longitude: 50.5234,
    latitudeDelta: 1.05,
    longitudeDelta: 0.05,
};

export default function ExploreScreen() {
    const { colors } = useTheme();
    const mapRef = useRef<MapView>(null);
    const [region, setRegion] = useState<Region>(DEFAULT_REGION);
    const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
    const [query, setQuery] = useState("");
    const [searchMarker, setSearchMarker] = useState<{ latitude: number; longitude: number; title: string } | null>(null);
    const [searching, setSearching] = useState(false);

    useEffect(() => {
        locateUser();
    }, []);

    async function locateUser() {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
            Alert.alert("Permission required", "Allow location access to see your position on the map.");
            return;
        }
        const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        const coords = { latitude: loc.coords.latitude, longitude: loc.coords.longitude };
        setUserLocation(coords);
        const newRegion = { ...coords, latitudeDelta: 0.05, longitudeDelta: 0.05 };
        setRegion(newRegion);
        mapRef.current?.animateToRegion(newRegion, 800);
    }

    function zoom(factor: number) {
        const newRegion = {
            ...region,
            latitudeDelta: region.latitudeDelta * factor,
            longitudeDelta: region.longitudeDelta * factor,
        };
        setRegion(newRegion);
        mapRef.current?.animateToRegion(newRegion, 300);
    }

    async function searchPlace() {
        const trimmed = query.trim();
        if (!trimmed) return;
        setSearching(true);
        try {
            const results = await Location.geocodeAsync(trimmed);
            if (results.length === 0) {
                Alert.alert("Not found", `Could not find "${trimmed}".`);
                return;
            }
            const { latitude, longitude } = results[0];
            const newRegion = { latitude, longitude, latitudeDelta: 0.05, longitudeDelta: 0.05 };
            setSearchMarker({ latitude, longitude, title: trimmed });
            setRegion(newRegion);
            mapRef.current?.animateToRegion(newRegion, 800);
        } finally {
            setSearching(false);
        }
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["top"]}>
            <MapView
                ref={mapRef}
                style={styles.map}
                region={region}
                onRegionChangeComplete={setRegion}
                showsUserLocation
                showsMyLocationButton={false}
            >
                {userLocation && (
                    <Marker coordinate={userLocation} title="You are here" />
                )}
                {searchMarker && (
                    <Marker coordinate={searchMarker} title={searchMarker.title} pinColor={colors.accent} />
                )}
            </MapView>

            <View style={[styles.searchBar, { backgroundColor: colors.card }]}>
                <TextInput
                    style={[styles.searchInput, { color: colors.text }]}
                    placeholder="Search place..."
                    placeholderTextColor={colors.muted}
                    value={query}
                    onChangeText={setQuery}
                    onSubmitEditing={searchPlace}
                    returnKeyType="search"
                />
                <TouchableOpacity style={[styles.searchButton, { backgroundColor: colors.accent }]} onPress={searchPlace} disabled={searching}>
                    {searching
                        ? <ActivityIndicator color="#fff" size="small" />
                        : <Text style={styles.searchButtonText}>Go</Text>
                    }
                </TouchableOpacity>
            </View>

            <View style={[styles.zoomButtons, { backgroundColor: colors.card }]}>
                <TouchableOpacity style={styles.zoomButton} onPress={() => zoom(0.5)}>
                    <Text style={[styles.zoomText, { color: colors.accent }]}>+</Text>
                </TouchableOpacity>
                <View style={[styles.zoomDivider, { backgroundColor: colors.border }]} />
                <TouchableOpacity style={styles.zoomButton} onPress={() => zoom(2)}>
                    <Text style={[styles.zoomText, { color: colors.accent }]}>−</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={[styles.locateButton, { backgroundColor: colors.card }]} onPress={locateUser}>
                <Text style={[styles.locateIcon, { color: colors.accent }]}>◎</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        flex: 1,
    },
    searchBar: {
        position: "absolute",
        top: 76,
        left: 16,
        right: 16,
        flexDirection: "row",
        borderRadius: 14,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 4,
        overflow: "hidden",
    },
    searchInput: {
        flex: 1,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
    },
    searchButton: {
        paddingHorizontal: 18,
        alignItems: "center",
        justifyContent: "center",
    },
    searchButtonText: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 14,
    },
    zoomButtons: {
        position: "absolute",
        bottom: 96,
        right: 20,
        borderRadius: 14,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
        overflow: "hidden",
    },
    zoomButton: {
        width: 48,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
    },
    zoomText: {
        fontSize: 24,
        fontWeight: "400",
    },
    zoomDivider: {
        height: 1,
        marginHorizontal: 8,
    },
    locateButton: {
        position: "absolute",
        bottom: 32,
        right: 20,
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 2,
    },
    locateIcon: {
        fontSize: 24,
    },
});
