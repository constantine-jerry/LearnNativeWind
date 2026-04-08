import React from 'react';
import {FlatList, Pressable, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../navigation/types';
import {lessons} from '../lessons';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const COLORS = [
  'bg-blue-500',
  'bg-green-500',
  'bg-purple-500',
  'bg-orange-500',
  'bg-pink-500',
  'bg-teal-500',
  'bg-red-500',
  'bg-indigo-500',
];

export default function HomeScreen({navigation}: Props) {
  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={lessons}
        keyExtractor={item => item.id}
        contentContainerStyle={{paddingVertical: 16}}
        renderItem={({item, index}) => (
          <Pressable
            className="mx-4 mb-3 bg-white rounded-xl p-4 flex-row items-center"
            style={{
              shadowColor: '#000',
              shadowOffset: {width: 0, height: 1},
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 2,
            }}
            onPress={() =>
              navigation.navigate('Lesson', {lessonId: item.id})
            }>
            <View
              className={`w-12 h-12 rounded-full items-center justify-center ${COLORS[index % COLORS.length]}`}>
              <Text className="text-white font-bold text-lg">
                {item.number}
              </Text>
            </View>
            <View className="flex-1 ml-4">
              <Text className="text-base font-semibold text-gray-900">
                {item.title}
              </Text>
              <Text className="text-sm text-gray-500 mt-1">
                {item.description}
              </Text>
            </View>
            <Text className="text-gray-400 text-lg ml-2">›</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
