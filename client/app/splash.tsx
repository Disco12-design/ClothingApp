import { AccessibilityInfo,Animated, Easing, Image,Text,useWindowDimensions, View} from "react-native";
import { useEffect, useRef } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "@/constants";

const DURATION = 8000;
const WORD = "forever";

export default function SplashScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const progress = useRef(new Animated.Value(0)).current;
  const logoWidth = Math.min(width * 0.7, 280);
  const markWidth = logoWidth * 0.235;
  const logoHeight = logoWidth * (150 / 804);

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let animation: Animated.CompositeAnimation | undefined;

    const start = (reduceMotion: boolean) => {
      if (!active) return;

      if (reduceMotion) {
        progress.setValue(0.7);
        timer = setTimeout(() => router.replace("/welcome"), 1800);
        return;
      }

      animation = Animated.timing(progress, {
        toValue: 1,
        duration: DURATION,
        easing: Easing.linear,
        useNativeDriver: true,
      });
      animation.start(({ finished }) => {
        if (finished && active) router.replace("/welcome");
      });
    };

    AccessibilityInfo.isReduceMotionEnabled()
      .then(start)
      .catch((error) => {
        console.warn("Could not check the reduce motion setting:", error);
        start(false);
      });

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
      animation?.stop();
    };
  }, [progress, router]);

  const fadeOut = progress.interpolate({
    inputRange: [0, 188 / 240, 230 / 240, 1],
    outputRange: [1, 1, 0.2, 0.2],
    extrapolate: "clamp",
  });
  const markX = progress.interpolate({
    inputRange: [0, 20 / 240, 64 / 240, 1],
    outputRange: [-width, -width, 0, 0],
    extrapolate: "clamp",
  });
  const streakOpacity = progress.interpolate({
    inputRange: [0, 20 / 240, 35 / 240, 64 / 240, 1],
    outputRange: [0, 0, 0.8, 0, 0],
    extrapolate: "clamp",
  });
  const tagline = progress.interpolate({
    inputRange: [0, 132 / 240, 156 / 240, 1],
    outputRange: [0, 0, 1, 1],
    extrapolate: "clamp",
  });
  const loader = progress.interpolate({
    inputRange: [0, 136 / 240, 152 / 240, 186 / 240, 198 / 240, 1],
    outputRange: [0, 0, 1, 1, 0, 0],
    extrapolate: "clamp",
  });
  const spin = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "2160deg"],
  });
  const arrow = progress.interpolate({
    inputRange: [0, 206 / 240, 224 / 240, 1],
    outputRange: [0, 0, 1, 1],
    extrapolate: "clamp",
  });

  return (
    <View
      style={{ flex: 1, backgroundColor: COLORS.background, overflow: "hidden" }}
      accessibilityLabel="Forever"
    >
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: -height * 0.31,
          left: -width * 0.35,
          width: width * 1.7,
          height: height * 0.49,
          borderRadius: width,
          backgroundColor: COLORS.surface,
          transform: [{ rotate: "12deg" }],
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          bottom: -height * 0.23,
          left: -width * 0.45,
          width: width * 1.9,
          height: height * 0.43,
          borderRadius: width,
          backgroundColor: "rgba(255,76,59,0.12)",
          transform: [{ rotate: "-9deg" }],
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          bottom: -height * 0.28,
          left: -width * 0.25,
          width: width * 1.7,
          height: height * 0.4,
          borderRadius: width,
          backgroundColor: COLORS.surface,
          transform: [{ rotate: "8deg" }],
        }}
      />

      <Animated.View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          opacity: fadeOut,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Animated.View style={{ transform: [{ translateX: markX }] }}>
            {[-9, 0, 9].map((offset) => (
              <Animated.View
                key={offset}
                style={{
                  position: "absolute",
                  right: markWidth * 0.7,
                  top: logoHeight / 2 + offset,
                  width: width * 0.35,
                  height: 2,
                  backgroundColor: COLORS.accent,
                  opacity: streakOpacity,
                }}
              />
            ))}
            <View style={{ width: markWidth, height: logoHeight, overflow: "hidden" }}>
              <Image
                source={require("../assets/logo.png")}
                resizeMode="stretch"
                style={{ width: logoWidth, height: logoHeight, tintColor: COLORS.accent }}
              />
            </View>
          </Animated.View>

          <View style={{ flexDirection: "row", marginLeft: logoWidth * 0.025 }}>
            {WORD.split("").map((letter, index) => {
              const start = (68 + index * 5) / 240;
              const reveal = progress.interpolate({
                inputRange: [0, start, start + 18 / 240, 1],
                outputRange: [0, 0, 1, 1],
                extrapolate: "clamp",
              });
              return (
                <Animated.Text
                  key={index}
                  style={{
                    color: COLORS.primary,
                    fontSize: logoWidth * 0.19,
                    fontWeight: "500",
                    letterSpacing: -1.5,
                    opacity: reveal,
                    transform: [
                      {
                        translateX: reveal.interpolate({
                          inputRange: [0, 1],
                          outputRange: [-12, 0],
                        }),
                      },
                    ],
                  }}
                >
                  {letter}
                </Animated.Text>
              );
            })}
          </View>
        </View>

        <View
          style={{
            position: "absolute",
            top: height * 0.65,
            alignItems: "center",
          }}
        >
          <Animated.View
            style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              borderWidth: 2,
              borderColor: COLORS.border,
              borderTopColor: COLORS.accent,
              opacity: loader,
              transform: [{ rotate: spin }],
            }}
          />
          <Animated.Text
            style={{
              marginTop: 24,
              color: COLORS.secondary,
              fontSize: 12,
              letterSpacing: 2,
              opacity: tagline,
            }}
          >
            Shop · Save · Repeat
          </Animated.Text>
        </View>
      </Animated.View>

      <Animated.View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: height * 0.59,
          alignSelf: "center",
          width: 46,
          height: 46,
          borderRadius: 23,
          borderWidth: 2,
          borderColor: COLORS.accent,
          alignItems: "center",
          justifyContent: "center",
          opacity: arrow,
          transform: [
            {
              scale: arrow.interpolate({
                inputRange: [0, 1],
                outputRange: [0.6, 1],
              }),
            },
          ],
        }}
      >
        <Ionicons name="arrow-forward" size={22} color={COLORS.accent} />
      </Animated.View>
    </View>
  );
}
