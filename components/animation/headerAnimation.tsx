import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";

export default function AnimatedText({
  children,
  isHorizontal = false,
  customStyle = {},
}: {
  children: React.ReactNode;
  isHorizontal?: boolean;
  customStyle?: object;
}) {
  const translateY = useRef(new Animated.Value(-50)).current;
  const translateX = useRef(new Animated.Value(100)).current;

  useEffect(() => {
    if (isHorizontal) {
      Animated.timing(translateX, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(translateY, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }
  }, [isHorizontal, translateX, translateY]);

  return (
    <Animated.Text
      style={[
        { transform: [isHorizontal ? { translateX } : { translateY }] },
        customStyle,
      ]}
    >
      {children}
    </Animated.Text>
  );
}
