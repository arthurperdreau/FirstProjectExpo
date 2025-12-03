import { useEffect, useState } from "react";
import { View, Text } from "react-native";
import * as SecureStore from "expo-secure-store";
import { useRouter } from "expo-router";

export default function HelloRoute() {
    const router = useRouter();
    const [result, setResult] = useState(null);

    useEffect(() => {
        const loadHello = async () => {
            const token = await SecureStore.getItemAsync("token");

            if (!token) {
                router.replace("/login");
                return;
            }

            try {
                const response = await fetch("https://expo.emiliechanavat.com/api/hello", {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });

                if (response.status === 401) {
                    router.replace("/login");
                    return;
                }

                const text = await response.json();
                setResult(text);


            } catch (error) {
                console.log("Erreur API:", error);
                setResult("Erreur lors du fetch.");
            }
        };

        loadHello();
    }, []);

    return (
        <View style={{ padding: 20 }}>

            {result && (
                <Text style={{ marginTop: 20 }}>
                    {JSON.stringify(result.message, null, 2)}
                </Text>
            )}
        </View>
    );
}
