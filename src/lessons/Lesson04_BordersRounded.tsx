import React from 'react';
import {Text, View} from 'react-native';
import LessonShell, {Section} from '../components/LessonShell';

export default function Lesson04_BordersRounded() {
  return (
    <LessonShell title="第 4 课：边框与圆角">
      {/* ========== 边框宽度 ========== */}
      <Section title="1. 边框宽度（border / border-2 / border-4 / border-8）">
        <View className="flex-row flex-wrap" style={{gap: 12}}>
          {[
            {cls: 'border', label: 'border (1px)'},
            {cls: 'border-2', label: 'border-2'},
            {cls: 'border-4', label: 'border-4'},
            {cls: 'border-8', label: 'border-8'},
          ].map(item => (
            <View key={item.cls} className="items-center">
              <View
                className={`${item.cls} border-blue-500 w-16 h-16 rounded items-center justify-center`}>
                <Text className="text-xs text-gray-600">{item.label}</Text>
              </View>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== 方向边框 ========== */}
      <Section title="2. 方向边框（border-t/b/l/r）">
        <Text className="text-sm text-gray-600 mb-2">
          只在特定方向添加边框，常用于分割线效果
        </Text>
        <View className="flex-row flex-wrap" style={{gap: 12}}>
          {[
            {cls: 'border-t-2', label: 'border-t'},
            {cls: 'border-b-2', label: 'border-b'},
            {cls: 'border-l-2', label: 'border-l'},
            {cls: 'border-r-2', label: 'border-r'},
          ].map(item => (
            <View key={item.cls} className="items-center">
              <View
                className={`${item.cls} border-red-500 bg-gray-50 w-16 h-16 items-center justify-center`}>
                <Text className="text-xs text-gray-600">{item.label}</Text>
              </View>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== 边框颜色 ========== */}
      <Section title="3. 边框颜色">
        <View className="flex-row flex-wrap" style={{gap: 8}}>
          {[
            'border-gray-300',
            'border-red-500',
            'border-blue-500',
            'border-green-500',
            'border-purple-500',
            'border-orange-500',
          ].map(cls => (
            <View
              key={cls}
              className={`border-2 ${cls} px-3 py-2 rounded-lg`}>
              <Text className="text-xs text-gray-600">{cls}</Text>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== 圆角 ========== */}
      <Section title="4. 圆角（rounded-none ~ rounded-full）">
        <View className="flex-row flex-wrap" style={{gap: 12}}>
          {[
            {cls: 'rounded-none', label: 'none'},
            {cls: 'rounded-sm', label: 'sm'},
            {cls: 'rounded', label: '默认'},
            {cls: 'rounded-md', label: 'md'},
            {cls: 'rounded-lg', label: 'lg'},
            {cls: 'rounded-xl', label: 'xl'},
            {cls: 'rounded-2xl', label: '2xl'},
            {cls: 'rounded-full', label: 'full'},
          ].map(item => (
            <View key={item.cls} className="items-center">
              <View
                className={`${item.cls} bg-indigo-500 w-14 h-14 items-center justify-center`}>
                <Text className="text-white text-xs font-bold">{item.label}</Text>
              </View>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== 方向圆角 ========== */}
      <Section title="5. 方向圆角（rounded-t / rounded-tl 等）">
        <Text className="text-sm text-gray-600 mb-2">
          只对特定角应用圆角
        </Text>
        <View className="flex-row flex-wrap" style={{gap: 12}}>
          {[
            {cls: 'rounded-t-xl', label: 'rounded-t-xl'},
            {cls: 'rounded-b-xl', label: 'rounded-b-xl'},
            {cls: 'rounded-l-xl', label: 'rounded-l-xl'},
            {cls: 'rounded-r-xl', label: 'rounded-r-xl'},
            {cls: 'rounded-tl-xl', label: 'rounded-tl-xl'},
            {cls: 'rounded-br-xl', label: 'rounded-br-xl'},
          ].map(item => (
            <View key={item.cls} className="items-center">
              <View
                className={`${item.cls} bg-teal-500 w-16 h-16 items-center justify-center`}>
                <Text className="text-white text-xs">{item.label.replace('rounded-', '')}</Text>
              </View>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== 阴影 ========== */}
      <Section title="6. 阴影（shadow-sm ~ shadow-2xl）">
        <Text className="text-sm text-gray-600 mb-2">
          注意：React Native 中阴影在 iOS 上效果最好，Android 需要 elevation
        </Text>
        <View className="space-y-4">
          {[
            {cls: 'shadow-sm', label: 'shadow-sm'},
            {cls: 'shadow', label: 'shadow'},
            {cls: 'shadow-md', label: 'shadow-md'},
            {cls: 'shadow-lg', label: 'shadow-lg'},
            {cls: 'shadow-xl', label: 'shadow-xl'},
            {cls: 'shadow-2xl', label: 'shadow-2xl'},
          ].map(item => (
            <View
              key={item.cls}
              className={`${item.cls} bg-white p-4 rounded-lg`}>
              <Text className="text-sm text-gray-700 font-medium">{item.label}</Text>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== 实战：头像组件 ========== */}
      <Section title="7. 实战示例：头像组件">
        <Text className="text-sm text-gray-600 mb-2">
          用 rounded-full + border 实现圆形头像
        </Text>
        <View className="flex-row items-end space-x-4">
          {/* 小头像 */}
          <View className="items-center">
            <View className="w-10 h-10 rounded-full bg-gradient-to-r border-2 border-white bg-pink-400 items-center justify-center shadow">
              <Text className="text-white font-bold text-sm">J</Text>
            </View>
            <Text className="text-xs text-gray-500 mt-1">小</Text>
          </View>

          {/* 中头像 */}
          <View className="items-center">
            <View className="w-14 h-14 rounded-full border-2 border-blue-400 bg-blue-500 items-center justify-center shadow-md">
              <Text className="text-white font-bold text-lg">A</Text>
            </View>
            <Text className="text-xs text-gray-500 mt-1">中</Text>
          </View>

          {/* 大头像 */}
          <View className="items-center">
            <View className="w-20 h-20 rounded-full border-4 border-purple-300 bg-purple-500 items-center justify-center shadow-lg">
              <Text className="text-white font-bold text-2xl">M</Text>
            </View>
            <Text className="text-xs text-gray-500 mt-1">大</Text>
          </View>

          {/* 带在线状态的头像 */}
          <View className="items-center">
            <View>
              <View className="w-14 h-14 rounded-full bg-gray-400 items-center justify-center">
                <Text className="text-white font-bold text-lg">K</Text>
              </View>
              <View className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
            </View>
            <Text className="text-xs text-gray-500 mt-1">在线</Text>
          </View>
        </View>
      </Section>

      {/* ========== 实战：标签/徽章 ========== */}
      <Section title="8. 实战示例：标签 / 徽章">
        <View className="flex-row flex-wrap" style={{gap: 8}}>
          <View className="bg-blue-100 px-3 py-1 rounded-full">
            <Text className="text-blue-700 text-xs font-medium">React Native</Text>
          </View>
          <View className="bg-green-100 px-3 py-1 rounded-full">
            <Text className="text-green-700 text-xs font-medium">NativeWind</Text>
          </View>
          <View className="bg-purple-100 px-3 py-1 rounded-full">
            <Text className="text-purple-700 text-xs font-medium">Tailwind CSS</Text>
          </View>
          <View className="bg-red-100 px-3 py-1 rounded-full">
            <Text className="text-red-700 text-xs font-medium">TypeScript</Text>
          </View>
          <View className="border border-gray-300 px-3 py-1 rounded-full">
            <Text className="text-gray-600 text-xs font-medium">Outline 样式</Text>
          </View>
          <View className="bg-orange-500 px-3 py-1 rounded-full">
            <Text className="text-white text-xs font-bold">NEW</Text>
          </View>
        </View>
      </Section>

      {/* ========== 实战：分割线 ========== */}
      <Section title="9. 实战示例：分割线">
        <View className="bg-gray-50 p-4 rounded-lg">
          <Text className="text-base text-gray-700">第一段内容</Text>

          {/* 实线分割 */}
          <View className="border-b border-gray-200 my-3" />

          <Text className="text-base text-gray-700">第二段内容</Text>

          {/* 带文字的分割线 */}
          <View className="flex-row items-center my-3">
            <View className="flex-1 border-b border-gray-300" />
            <Text className="mx-3 text-xs text-gray-400">OR</Text>
            <View className="flex-1 border-b border-gray-300" />
          </View>

          <Text className="text-base text-gray-700">第三段内容</Text>

          {/* 粗分割线 */}
          <View className="border-b-4 border-blue-500 my-3 w-16" />

          <Text className="text-base text-gray-700">第四段内容</Text>
        </View>
      </Section>
    </LessonShell>
  );
}
