import { CameraView, type BarcodeScanningResult, type BarcodeSettings, useCameraPermissions } from "expo-camera";
import { useCallback, useMemo, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();

  const [ean, setEan] = useState<string>("");
  const [type, setType] = useState<string>("");

  const barcodeScannerSettings = useMemo<BarcodeSettings>(
    () => ({
      barcodeTypes: ["ean13", "ean8"],
    }),
    []
  );

  const onBarcodeScanned = useCallback((result: BarcodeScanningResult) => {
    setEan(result.data ?? "");
    setType(result.type ?? "");
  }, []);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Salli kameran käyttö</Text>
        <Button title="grant permission" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={barcodeScannerSettings}
        onBarcodeScanned={onBarcodeScanned}
      />

      <View style={styles.bottomPanel}>
        <Text style={styles.label}>EAN:</Text>
        <Text selectable style={styles.value}>
          {ean || "—"}
        </Text>

        <Text style={styles.meta}>Type: {type || "—"}</Text>

        <Button title="Clear" onPress={() => { setEan(""); setType(""); }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  bottomPanel: {
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  message: { fontSize: 16, marginBottom: 12 },
  label: { fontSize: 16, marginBottom: 6 },
  value: { fontSize: 28, fontWeight: "600", marginBottom: 8 },
  meta: { fontSize: 14, opacity: 0.7, marginBottom: 12 },
});
