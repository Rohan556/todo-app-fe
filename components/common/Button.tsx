import React from "react";
import { Text, TouchableOpacity } from "react-native";

function ButtonComponent({ title }: { title: string }) {
  return (
    <TouchableOpacity>
      <Text style={buttonStyles.button}>{title}</Text>
    </TouchableOpacity>
  );
}

const buttonStyles = {
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
};

export default ButtonComponent;
