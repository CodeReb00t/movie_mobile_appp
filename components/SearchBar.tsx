import { View, Text, Image, TextInput } from "react-native";
import React from "react";
import { icons } from "@/constants/icons";

interface SearchBarProps {
  onPress?: () => void;
  placeholder: string;
}

export default function SearchBar({ onPress, placeholder }: SearchBarProps) {
  return (
    <View className="flex-row items-center bg-white rounded-full px-5 py-4">
      {/* <Text className="bg-white helper">SearchBar</Text> */}
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor="#AB8Bff"
      />
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        value=""
        onChangeText={() => {}}
        placeholderTextColor="#a8b5db"
        className="flex-1 ml-2 text-white"
      />
    </View>
  );
}
