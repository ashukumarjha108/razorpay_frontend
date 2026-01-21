import { View, ActivityIndicator } from "react-native";
import { WebView } from "react-native-webview";
import { useRouter } from "expo-router";
// "http://192.168.46.4/checkout.html"
// https://38UwDNIkuymyjnWBFGr4uEsUNU1_kfG7utRSeYd2yGq6b2oh.ngrok-free.app/checkout.html
export default function PaymentScreen() {
  const router = useRouter();

  return (
    <WebView
      source={{ uri: "https://razorpay-backend-e3ud.onrender.com" }}
      startInLoadingState
      renderLoading={() => <ActivityIndicator size="large" />}
      onMessage={(event) => {
        const receipt = JSON.parse(event.nativeEvent.data);
        router.push({
          pathname: "/receipt",
          params: { receipt: JSON.stringify(receipt) },
        });
      }}
    />
  );
}
