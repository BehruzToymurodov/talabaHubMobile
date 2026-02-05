import React from "react";
import { Image, Text, View } from "react-native";
import { useTheme } from "../../app/ThemeProvider";
import { getBrandImage } from "../../utils/getBrandImage";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export const BrandAvatar: React.FC<{
  brandId: string;
  name: string;
  size?: number;
}> = ({ brandId, name, size = 52 }) => {
  const { theme } = useTheme();
  const image = getBrandImage(brandId);

  if (image) {
    return (
      <Image
        source={image}
        style={{ width: size, height: size, borderRadius: size / 3, backgroundColor: theme.colors.primarySoft }}
        resizeMode="cover"
      />
    );
  }

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 3,
        backgroundColor: theme.colors.primarySoft,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={{ color: theme.colors.primary, fontWeight: "700" }}>{getInitials(name)}</Text>
    </View>
  );
};
