import { useState, useEffect } from "react";
import { Dimensions, Alert, Vibration, Text } from "react-native";
import { Camera, CameraView } from "expo-camera";
import { router } from "expo-router";
import * as Linking from "expo-linking";

const QRScanner: React.FC = () => {
    const [hasCameraPermission, setCameraPermission] = useState<boolean | null>(null);
    const [hasAudioPermission, setAudioPermission] = useState<boolean | null>(null);

    const [scanned, setScanned] = useState(false);

    useEffect(() => {
        const requestPermissions = async () => {
            const cameraPermission = await Camera.requestCameraPermissionsAsync();
            const audioPermission = await Camera.requestMicrophonePermissionsAsync();

            setCameraPermission(cameraPermission.status === "granted");
            setAudioPermission(audioPermission.status === "granted");
        };

        requestPermissions();
    }, []);

    useEffect(() => {
        if (hasCameraPermission !== null && hasAudioPermission !== null) {
            if (!hasCameraPermission || !hasAudioPermission) {
                Alert.alert(
                    "Camera Permissions Required",
                    "You must grant access to your camera to scan QR codes",
                    [
                        { text: "Go to settings", onPress: goToSettings },
                        { text: "Cancel", onPress: () => router.dismissAll(), style: "cancel" },
                    ]
                );
            }
        }
    }, [hasCameraPermission, hasAudioPermission]);

    const handleBarCodeScanned = async ({ data }) => {
        if (scanned) return;
        setScanned(true);

        Vibration.vibrate();
        console.log("data", data);

        Alert.alert(
            "QR Code scanné",
            data,
            [
                {
                    text: "OK",
                    onPress: () => setScanned(false)
                }
            ]
        );

    };

    const goToSettings = () => {
        Linking.openSettings();
    };

    if (!hasCameraPermission || !hasAudioPermission) {
        return <Text>Loading permissions...</Text>;
    }

    return (
        <CameraView
            onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
            style={{ height: Dimensions.get("window").height }}
        />
    );
};

export default QRScanner;
