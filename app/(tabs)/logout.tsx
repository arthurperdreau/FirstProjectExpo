import * as SecureStore from "expo-secure-store";
import { router } from "expo-router";
import {Button} from "react-native";

async function logout() {
    await SecureStore.deleteItemAsync("token");
    router.replace("/login"); // redirection
}
export default function logoutRoute() {
    return (
        <Button title="Logout" onPress={logout} />

    )
}
