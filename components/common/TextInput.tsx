import React, { useState } from "react";
import { Text, TextInput, View } from "react-native";

function TextInputComponent({
  placeholder,
  name,
}: {
  placeholder?: string;
  name: string;
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View>
      {isFocused && <Text style={TextInputStyles.displayName}>{name}</Text>}
      <TextInput
        style={TextInputStyles.input}
        placeholder={placeholder}
        onFocus={() => setIsFocused(true)}
      />
    </View>
  );
}

const TextInputStyles = {
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 8,
    width: 300,
    position: "relative",
  },
  container: {
    display: "block",
  },
  displayName: {
    position: "absolute",
    top: -8,
    left: 10,
    opacity: 1,
    zIndex: 1,
    innerWidth: "fit-content",
    backgroundColor: "white",
    fontSize: 12,
  },
};

export default TextInputComponent;
