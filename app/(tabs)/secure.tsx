import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import {Link, router} from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import {useEffect, useState} from "react";


export async function getToken() {
    return await SecureStore.getItemAsync("token");
}


export default function ProtectedScreen() {

    useEffect(() => {
        const checkAuth = async () => {
            const token = await getToken();

            if (!token) {
                router.replace("/login");
            }
        };

        checkAuth();
    }, []);

    return (
        <Text>Page sécurisée !</Text>
    );
}
