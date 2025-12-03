import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
    return (
        <View style={styles.container}>

            {/* Image d'accueil */}
            <Image
                source={require('@/assets/images/enzo.jpg')}
                style={styles.image}
            />

            {/* Légende */}
            <Text style={styles.caption}>
                Bienvenue sur la page de présentation d'Enzo Vicent
            </Text>

            {/* Lien vers une autre page */}
            <Link href="/explore" style={styles.button}>
                <Text style={styles.buttonText}>Aller sur la page Explore</Text>
            </Link>
            <Link href="/map" style={styles.button}>
                <Text style={styles.buttonText}>Aller sur la page Map</Text>
            </Link>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        backgroundColor: '#fff',
        paddingTop: 50,
    },
    image: {
        width: '90%',
        height: 250,
        borderRadius: 12,
        marginBottom: 20,
    },
    caption: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 30,
        textAlign: 'center',
    },
    button: {
        marginTop: 20,
        backgroundColor: '#007bff',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
});
