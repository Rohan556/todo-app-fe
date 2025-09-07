import { TodoProvider } from "@/context/TodoContext";
import store from "@/redux/store";
import { Redirect, Stack, usePathname } from "expo-router";
import { SafeAreaView } from "react-native";
import { Provider, useSelector } from "react-redux";

function RouteGuard({ children }: { children: React.ReactNode }) {
  const token = useSelector((state: any) => state.auth.token);

  const pathname = usePathname();

  if (!token && pathname !== "/auth") {
    return <Redirect href="/auth" />;
  }

  return <SafeAreaView style={{ flex: 1 }}>{children}</SafeAreaView>;
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <RouteGuard>
        <TodoProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          </Stack>
        </TodoProvider>
      </RouteGuard>
    </Provider>
  );
}
