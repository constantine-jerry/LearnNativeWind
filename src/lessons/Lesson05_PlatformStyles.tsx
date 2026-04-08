import React, {useState} from 'react';
import {FlatList, Platform, Pressable, Text, View} from 'react-native';
import LessonShell, {Section} from '../components/LessonShell';

export default function Lesson05_PlatformStyles() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const tabs = ['推荐', '热门', '最新', '关注'];

  const toggleItem = (id: number) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id],
    );
  };

  return (
    <LessonShell title="第 5 课：响应式与条件样式">
      {/* ========== Platform 条件样式 ========== */}
      <Section title="1. Platform.OS 条件样式">
        <Text className="text-sm text-gray-600 mb-2">
          根据平台显示不同样式，当前平台：{Platform.OS}
        </Text>

        <View
          className={`p-4 rounded-lg ${
            Platform.OS === 'ios' ? 'bg-blue-50 border border-blue-200' : 'bg-green-50 border border-green-200'
          }`}>
          <Text
            className={`text-base font-semibold ${
              Platform.OS === 'ios' ? 'text-blue-700' : 'text-green-700'
            }`}>
            {Platform.OS === 'ios' ? '🍎 iOS 样式' : '🤖 Android 样式'}
          </Text>
          <Text
            className={`text-sm mt-1 ${
              Platform.OS === 'ios' ? 'text-blue-600' : 'text-green-600'
            }`}>
            这个卡片根据 Platform.OS 显示不同的颜色和图标
          </Text>
        </View>

        <View className="bg-gray-50 p-3 rounded-lg mt-3">
          <Text className="text-xs text-gray-500 font-mono">
            {`className={\`\${Platform.OS === 'ios'\n  ? 'bg-blue-50 border-blue-200'\n  : 'bg-green-50 border-green-200'\n}\`}`}
          </Text>
        </View>
      </Section>

      {/* ========== 条件拼接 ========== */}
      <Section title="2. 条件拼接（三元表达式）">
        <Text className="text-sm text-gray-600 mb-2">
          用三元表达式动态切换 className
        </Text>

        <View className="flex-row space-x-3">
          {['成功', '警告', '错误'].map((status, i) => {
            const colors = [
              'bg-green-100 border-green-400',
              'bg-yellow-100 border-yellow-400',
              'bg-red-100 border-red-400',
            ];
            const textColors = [
              'text-green-700',
              'text-yellow-700',
              'text-red-700',
            ];
            return (
              <View
                key={status}
                className={`flex-1 p-3 rounded-lg border ${colors[i]}`}>
                <Text className={`text-sm font-semibold ${textColors[i]}`}>
                  {status}
                </Text>
              </View>
            );
          })}
        </View>

        <View className="bg-gray-50 p-3 rounded-lg mt-3">
          <Text className="text-xs text-gray-500 font-mono">
            {`// 根据状态选择颜色\nconst colors = isSuccess\n  ? 'bg-green-100 border-green-400'\n  : 'bg-red-100 border-red-400';`}
          </Text>
        </View>
      </Section>

      {/* ========== 状态驱动样式 ========== */}
      <Section title="3. useState 状态驱动样式">
        <Text className="text-sm text-gray-600 mb-2">
          点击按钮切换激活/非激活状态
        </Text>

        <View className="flex-row flex-wrap" style={{gap: 8}}>
          {['蓝色', '绿色', '紫色', '红色'].map((color, i) => {
            const isActive = selectedItems.includes(i);
            const activeColors = [
              'bg-blue-500',
              'bg-green-500',
              'bg-purple-500',
              'bg-red-500',
            ];
            return (
              <Pressable
                key={color}
                onPress={() => toggleItem(i)}
                className={`px-4 py-2 rounded-full border-2 ${
                  isActive
                    ? `${activeColors[i]} border-transparent`
                    : 'bg-white border-gray-300'
                }`}>
                <Text
                  className={`text-sm font-medium ${
                    isActive ? 'text-white' : 'text-gray-600'
                  }`}>
                  {isActive ? `✓ ${color}` : color}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text className="text-xs text-gray-400 mt-2">
          已选中：{selectedItems.length} 个
        </Text>
      </Section>

      {/* ========== Pressable 按压效果 ========== */}
      <Section title="4. Pressable 按压反馈样式">
        <Text className="text-sm text-gray-600 mb-2">
          Pressable 的 children 可以是函数，根据 pressed 状态切换样式
        </Text>

        <View className="space-y-3">
          {/* 按钮 1：背景色变化 */}
          <Pressable
            className="bg-blue-600 active:bg-blue-800 py-3 px-6 rounded-lg items-center">
            <Text className="text-white font-semibold">
              按下变深色（active:bg-blue-800）
            </Text>
          </Pressable>

          {/* 按钮 2：缩放效果用 opacity */}
          <Pressable
            className="bg-green-600 active:opacity-70 py-3 px-6 rounded-lg items-center">
            <Text className="text-white font-semibold">
              按下变半透明（active:opacity-70）
            </Text>
          </Pressable>

          {/* 按钮 3：outline 风格 */}
          <Pressable
            className="border-2 border-purple-500 active:bg-purple-500 py-3 px-6 rounded-lg items-center">
            {({pressed}) => (
              <Text
                className={`font-semibold ${
                  pressed ? 'text-white' : 'text-purple-500'
                }`}>
                Outline → 填充（pressed 函数式）
              </Text>
            )}
          </Pressable>
        </View>

        <View className="bg-gray-50 p-3 rounded-lg mt-3">
          <Text className="text-xs text-gray-500 font-mono">
            {`// 方式1：active: 伪类\nclassName="bg-blue-600 active:bg-blue-800"\n\n// 方式2：函数式 children\n{({pressed}) => (\n  <Text className={pressed ? 'text-white' : 'text-purple-500'}>\n)}`}
          </Text>
        </View>
      </Section>

      {/* ========== 奇偶行样式 ========== */}
      <Section title="5. 列表中的条件样式（奇偶行）">
        <Text className="text-sm text-gray-600 mb-2">
          根据 index 奇偶切换背景色，增加列表可读性
        </Text>
        <View className="rounded-lg overflow-hidden border border-gray-200">
          {['React Native', 'NativeWind', 'Tailwind CSS', 'TypeScript', 'Metro Bundler', 'Babel'].map(
            (item, index) => (
              <View
                key={item}
                className={`px-4 py-3 flex-row justify-between items-center ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                } ${index > 0 ? 'border-t border-gray-100' : ''}`}>
                <Text className="text-sm text-gray-700">{item}</Text>
                <Text className="text-xs text-gray-400">#{index + 1}</Text>
              </View>
            ),
          )}
        </View>

        <View className="bg-gray-50 p-3 rounded-lg mt-3">
          <Text className="text-xs text-gray-500 font-mono">
            {`className={\`px-4 py-3 \${index % 2 === 0\n  ? 'bg-white'\n  : 'bg-gray-50'\n}\`}`}
          </Text>
        </View>
      </Section>

      {/* ========== 实战：Tab 栏 ========== */}
      <Section title="6. 实战示例：可切换 Tab 栏">
        <View className="bg-gray-100 rounded-xl p-1 flex-row">
          {tabs.map((tab, i) => (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(i)}
              className={`flex-1 py-2 rounded-lg items-center ${
                activeTab === i ? 'bg-white shadow-sm' : ''
              }`}>
              <Text
                className={`text-sm font-medium ${
                  activeTab === i ? 'text-blue-600' : 'text-gray-500'
                }`}>
                {tab}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Tab 内容 */}
        <View className="mt-3 bg-gray-50 rounded-lg p-4 items-center">
          <Text className="text-base text-gray-700 font-medium">
            当前选中：{tabs[activeTab]}
          </Text>
          <Text className="text-sm text-gray-400 mt-1">
            点击上方 Tab 切换
          </Text>
        </View>
      </Section>

      {/* ========== 实战：可选中列表 ========== */}
      <Section title="7. 实战示例：可选中列表">
        <View className="rounded-xl overflow-hidden border border-gray-200">
          {[
            {id: 10, name: '深色模式', desc: '自动跟随系统'},
            {id: 11, name: '推送通知', desc: '接收新消息提醒'},
            {id: 12, name: '自动更新', desc: '在 WiFi 下自动更新'},
            {id: 13, name: '数据同步', desc: '同步至云端'},
          ].map((item, index) => {
            const isSelected = selectedItems.includes(item.id);
            return (
              <Pressable
                key={item.id}
                onPress={() => toggleItem(item.id)}
                className={`px-4 py-3 flex-row items-center justify-between ${
                  isSelected ? 'bg-blue-50' : 'bg-white'
                } ${index > 0 ? 'border-t border-gray-100' : ''}`}>
                <View className="flex-1">
                  <Text
                    className={`text-sm font-medium ${
                      isSelected ? 'text-blue-700' : 'text-gray-700'
                    }`}>
                    {item.name}
                  </Text>
                  <Text className="text-xs text-gray-400 mt-0.5">
                    {item.desc}
                  </Text>
                </View>
                <View
                  className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                    isSelected
                      ? 'bg-blue-500 border-blue-500'
                      : 'border-gray-300'
                  }`}>
                  {isSelected && (
                    <Text className="text-white text-xs font-bold">✓</Text>
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>
      </Section>
    </LessonShell>
  );
}
