import { useAppDispatch } from "@/hooks/use-dispatch";
import { resetToken } from "@/redux/slices/authSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

function Settings() {
  const dispatch = useAppDispatch();

  return (
    <View>
      <TouchableOpacity
        onPress={async () => {
          dispatch(resetToken());
          await AsyncStorage.setItem("token", "");
        }}
      >
        <Text>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

export default Settings;
