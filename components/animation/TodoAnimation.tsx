import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";

export default function TodoAnimation({
  children,
  index,
  speed = "normal",
}: {
  children: React.ReactNode;
  index: number;
  speed?: "slow" | "normal" | "fast";
}) {
  const translateX = useRef(new Animated.Value(100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const speedMap = {
    slow: 500,
    normal: 300,
    fast: 150,
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: 0,
        duration: speedMap[speed],
        delay: index * 100, // Stagger the animations
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: speedMap[speed],
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index, translateX, opacity, speedMap, speed]);

  return (
    <Animated.View
      style={{
        transform: [{ translateX }],
        opacity,
      }}
    >
      {children}
    </Animated.View>
  );
}
