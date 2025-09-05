import { Redirect, Stack, usePathname } from "expo-router";
import { SafeAreaView } from "react-native";

function RouteGuard({ children }: { children: React.ReactNode }) {
  const isLoggedIn = false;

  const pathname = usePathname();

  if (!isLoggedIn && pathname !== "/auth") {
    return <Redirect href="/auth" />;
  }

  return <SafeAreaView style={{ flex: 1 }}>{children}</SafeAreaView>;
}

export default function RootLayout() {
  return (
    <RouteGuard>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </RouteGuard>
  );
}
