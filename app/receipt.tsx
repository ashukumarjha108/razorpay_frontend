import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function ReceiptScreen() {
  const { receipt } = useLocalSearchParams();
  const data = receipt ? JSON.parse(receipt as string) : null;

  if (!data) return <Text>No receipt</Text>;

  return (
    <View>
      <Text>✅ Payment Successful</Text>
      <Text>Order ID: {data.orderId}</Text>
      <Text>Payment ID: {data.paymentId}</Text>
      <Text>Amount: ₹{data.amount}</Text>
    </View>
  );
}
