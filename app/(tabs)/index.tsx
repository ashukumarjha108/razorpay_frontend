import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <WebView
        style={styles.webview}
        // NOTE: Use your newest ngrok link here
        source={{ 
          uri: "https://razorpay-backend-e3ud.onrender.com/checkout.html",
          headers: {
            "ngrok-skip-browser-warning": "69420"
          }
        }}
        startInLoadingState
        renderLoading={() => (
          <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
        )}
        onMessage={(event) => {
          try {
            const receipt = JSON.parse(event.nativeEvent.data);
            router.push({
              pathname: "/receipt", // Ensure you have app/receipt.tsx created
              params: { receipt: JSON.stringify(receipt) },
            });
          } catch (e) {
            console.error("Failed to parse message from WebView", e);
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
  },
  loader: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -25 }, { translateY: -25 }],
  }
});

