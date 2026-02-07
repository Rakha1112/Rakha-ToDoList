// app/_layout.tsx
import { Stack } from "expo-router";
import { PaperProvider, DefaultTheme } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

// Tambah ini di layout untuk ignore warnings
import { LogBox } from "react-native";
LogBox.ignoreLogs([/shadow.*/, /pointerEvents/]);

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#212121",
    accent: "#424242",
    background: "#FFFFFF",
    surface: "#FAFAFA",
    text: "#212121",
    disabled: "#9E9E9E",
    placeholder: "#BDBDBD",
    backdrop: "rgba(0,0,0,0.5)",
    notification: "#757575",
  },
  roundness: 8,
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <StatusBar style="light" backgroundColor="#212121" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
