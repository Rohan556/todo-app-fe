import ButtonComponent from "@/components/common/Button";
import TextInputComponent from "@/components/common/TextInput";
import { useNavigation } from "expo-router";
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

  navigation.setOptions({ title: hasAccount ? "Login" : "Create Account" });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <View style={styles.container}>
        <TextInputComponent placeholder="Email" name="Email" />
        <TextInputComponent placeholder="Password" name="Password" />
        <View style={{ flexDirection: "row", gap: 5, marginBottom: 20 }}>
          <Text>
            {hasAccount ? "Don't have an account yet?" : "Already a member?"}
          </Text>
          <Text style={styles.link} onPress={() => setHasAccount(!hasAccount)}>
            {hasAccount ? "Create Account" : "Login"}
          </Text>
        </View>
        <ButtonComponent title={hasAccount ? "Login" : "Sign Up"} />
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
