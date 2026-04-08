import React from 'react';
import {ScrollView, Text, View} from 'react-native';

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

export function Section({title, children}: SectionProps) {
  return (
    <View className="mb-6">
      <Text className="text-lg font-bold text-gray-800 mb-3">{title}</Text>
      {children}
    </View>
  );
}

interface LessonShellProps {
  title: string;
  children: React.ReactNode;
}

export default function LessonShell({title, children}: LessonShellProps) {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="text-2xl font-bold text-gray-900 mb-6">{title}</Text>
        {children}
      </View>
    </ScrollView>
  );
}
