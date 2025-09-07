import React from "react";
import { Text, TouchableOpacity } from "react-native";

function ButtonComponent({
  title,
  handleButtonClick,
  customStyles,
  type = "Primary",
}: {
  title: string;
  handleButtonClick?: () => void;
  customStyles?: object;
  type?: "Primary" | "Secondary";
}) {
  const backgroundColor = type === "Primary" ? "#007AFF" : "#FF3B30";

  return (
    <TouchableOpacity onPress={handleButtonClick}>
      <Text style={[buttonStyles.button, customStyles, { backgroundColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const buttonStyles = {
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};

export default ButtonComponent;
