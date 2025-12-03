import {View, Text, StyleSheet, Button} from 'react-native';
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
async function save(key, value) {
    await SecureStore.setItemAsync(key, value);
    console.log(key, value);
}

async function getValueFor(key) {
    let result = await SecureStore.getItemAsync(key);
    if (result) {
        alert("🔐 Here's your value 🔐 \n" + result);
    } else {
        alert('No values stored under that key.');
    }
}
export default function ExploreScreen() {

    const [result, setResult] = useState(null);

    useEffect(() => {
        const url = 'https://expo.emiliechanavat.com/api/login_check';

        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: 'test@mail.com',
                password: 'test'
            })
        })
            .then(res => res.json())
            .then(data => {
                console.log("Réponse API:", data);
                setResult(data);
            })
            .catch(err => {
                console.error(err);
                setResult({ error: "Erreur lors de l'appel API" });
            });
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Bienvenue O sur la page Explore 🌍</Text>

            {/* AFICHAGE RESULTAT API */}
            <Text style={{ marginTop: 20 }}>
                {result ? JSON.stringify(result, null, 2) : "Chargement..."}
            </Text>

            <Link href="/" >
                <Text>Aller sur la page index</Text>
            </Link>
            <Button title="Voir token" onPress={() => getValueFor("token")} />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    text: {},
});
