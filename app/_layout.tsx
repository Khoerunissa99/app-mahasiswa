import React, { useEffect, useState } from "react";
import { Stack, Slot, useRouter, useSegments } from "expo-router";
import { getUser } from "../storage";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;        

    const user = getUser();

    const inAuthGroup = segments[0] === "login";

    if (!user && !inAuthGroup) {
      router.replace("/login");
    }

    if (user && inAuthGroup) {
      router.replace("/(tabs)");
    }
  }, [isReady, segments]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="login" />
    </Stack>
  );
}
