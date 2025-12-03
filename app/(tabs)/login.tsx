import { View, TextInput, Button, Text } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { Link } from "expo-router";
import { useState } from "react";
import * as SecureStore from 'expo-secure-store';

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

export default function LoginForm() {
    const { control, handleSubmit, watch, formState: { errors } } = useForm();
    const [result, setResult] = useState(null);

    const onSubmit = async (data) => {
        console.log("Data:", data);

        const url = 'https://expo.emiliechanavat.com/api/login_check';

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: data.email,
                    password: data.password
                })
            });

            const json = await response.json();
            save("token", json.token);

            setResult(json);

        } catch (error) {
            console.error(error);
            setResult({ error: "Erreur lors de l'appel API" });
        }
    };

    return (
        <View>
            <Controller
                control={control}
                rules={{
                    required: 'Email is required',
                    pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email format'
                    }
                }}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                        placeholder="Email"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                    />
                )}
            />
            {errors.email && <Text>{errors.email.message}</Text>}

            <Controller
                control={control}
                rules={{ required: true }}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                        placeholder="Password"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        secureTextEntry
                    />
                )}
            />
            {errors.password && <Text>Password is required.</Text>}

            <Button title="Submit" onPress={handleSubmit(onSubmit)} />

            {result && (
                <Text style={{ marginTop: 20 }}>
                    {JSON.stringify(result.token, null, 2)}
                </Text>
            )}

            <Link href="/">
                <Text>Aller sur la page index</Text>
            </Link>
            <Button title="Voir token" onPress={() => getValueFor("token")} />

        </View>
    );
}
