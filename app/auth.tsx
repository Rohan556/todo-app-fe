import ButtonComponent from "@/components/common/Button";
import TextInputComponent from "@/components/common/TextInput";
import useAuthService from "@/services/authService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";

function AuthScreen() {
  const navigation = useNavigation();
  const [hasAccount, setHasAccount] = useState(true);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const { login } = useAuthService();
  const router = useRouter();

  navigation.setOptions({ title: hasAccount ? "Login" : "Create Account" });

  const handleInputChange = (text: string, field: "email" | "password") => {
    console.log({ text, field });
    setCredentials((prev) => ({ ...prev, [field]: text }));
  };

  const authenticateUser = async () => {
    if (hasAccount) {
      const token = await login(credentials);

      if (!token) {
        return;
      }

      await AsyncStorage.setItem("token", token);

      if (hasAccount) {
        router.replace("/Home");
      }
    } else {
      // Call signup API
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <View style={styles.container}>
        <TextInputComponent
          placeholder="Please enter your email"
          name="Email"
          handleInputChange={(text) => handleInputChange(text, "email")}
          value={credentials.email}
        />
        <TextInputComponent
          placeholder="Please enter your password"
          name="Password"
          handleInputChange={(text) => handleInputChange(text, "password")}
          value={credentials.password}
        />
        <View style={{ flexDirection: "row", gap: 5, marginBottom: 20 }}>
          <Text>
            {hasAccount ? "Don't have an account yet?" : "Already a member?"}
          </Text>
          <Text style={styles.link} onPress={() => setHasAccount(!hasAccount)}>
            {hasAccount ? "Create Account" : "Login"}
          </Text>
        </View>
        <ButtonComponent
          title={hasAccount ? "Login" : "Sign Up"}
          handleButtonClick={authenticateUser}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  link: {
    color: "blue",
    textDecorationLine: "underline",
  },
});

export default AuthScreen;
