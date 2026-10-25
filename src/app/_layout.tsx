import { Stack } from "expo-router";
import { Provider } from "react-redux";
import store from "../Features/store";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
        <Stack.Screen name="home" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="forgetPassword" options={{ headerShown: false }} />
        <Stack.Screen name="measurement" options={{ headerShown: false }} />
        <Stack.Screen name="catalogue" options={{ headerShown: false }} />
        <Stack.Screen name="addInvoiceForm" options={{ headerShown: false }} />
        <Stack.Screen name="invoice" options={{ headerShown: false }} />
        <Stack.Screen
          name="invoiceDetails/[id]"
          options={{ headerShown: false }}
        />
      </Stack>
    </Provider>
  );
}
