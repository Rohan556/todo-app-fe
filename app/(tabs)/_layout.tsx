import AnimatedText from "@/components/animation/headerAnimation";
import { useTodo } from "@/context/TodoContext";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs, usePathname } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

function TabLayout() {
  const pathname = usePathname();

  const { setOpenModal } = useTodo();

  return (
    <>
      <View style={styles.header}>
        <AnimatedText customStyle={styles.headerText}>
          <Text>Hello Rohan</Text>
        </AnimatedText>
        {pathname === "/Home" && (
          <TouchableOpacity onPress={() => setOpenModal(true)}>
            <FontAwesome6 name="add" size={24} color="black" />
          </TouchableOpacity>
        )}
      </View>
      <Tabs
        screenOptions={{
          headerShown: false,
          headerTitle: "Todo App",
          headerTitleStyle: {
            padding: 1,
            margin: 1,
            fontSize: 20,
            position: "relative",
            top: -40,
            zIndex: 1,
          },
          headerTitleContainerStyle: {
            padding: 1,
            margin: 1,
          },
        }}
      >
        <Tabs.Screen
          name="Home"
          options={{
            title: "Home",
            tabBarIcon: () => (
              <FontAwesome name="home" size={24} color="black" />
            ),
          }}
        />
        <Tabs.Screen
          name="Settings"
          options={{
            title: "Settings",
            tabBarIcon: () => (
              <Ionicons name="settings-sharp" size={24} color="black" />
            ),
          }}
        />
      </Tabs>
    </>
  );
}

const styles = {
  header: {
    height: 60,
    backgroundColor: "white",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e2e2",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
  },
};

export default TabLayout;
