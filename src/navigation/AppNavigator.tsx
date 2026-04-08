import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import type {RootStackParamList} from './types';
import HomeScreen from '../screens/HomeScreen';
import {lessons} from '../lessons';

const Stack = createNativeStackNavigator<RootStackParamList>();

function LessonRouter({
  route,
}: {
  route: {params: {lessonId: string}};
}) {
  const lesson = lessons.find(l => l.id === route.params.lessonId);
  if (!lesson) {
    return null;
  }
  const Component = lesson.component;
  return <Component />;
}

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerBackTitle: '返回',
      }}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{title: 'NativeWind 课程'}}
      />
      <Stack.Screen
        name="Lesson"
        component={LessonRouter}
        options={({route}) => {
          const lesson = lessons.find(l => l.id === route.params.lessonId);
          return {title: lesson?.title ?? '课程'};
        }}
      />
    </Stack.Navigator>
  );
}
