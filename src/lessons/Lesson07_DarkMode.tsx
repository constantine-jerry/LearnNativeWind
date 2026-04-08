import React, {useState} from 'react';
import {Pressable, Switch, Text, View} from 'react-native';
import LessonShell, {Section} from '../components/LessonShell';

// 暗色模式容器：NativeWind v2 使用 className="dark" 来启用暗色模式
function DarkModeContainer({
  isDark,
  children,
}: {
  isDark: boolean;
  children: React.ReactNode;
}) {
  return (
    <View className={isDark ? 'dark' : ''}>
      {children}
    </View>
  );
}

export default function Lesson07_DarkMode() {
  const [isDark, setIsDark] = useState(false);

  return (
    <LessonShell title="第 7 课：暗色模式">
      {/* ========== 配置说明 ========== */}
      <Section title="1. 配置 darkMode: 'class'">
        <View className="bg-gray-900 p-4 rounded-lg">
          <Text className="text-green-400 text-xs font-mono">
            {`// tailwind.config.js
module.exports = {
  darkMode: 'class',  // ← 关键配置
  content: [...],
  theme: { extend: {} },
};`}
          </Text>
        </View>
        <Text className="text-sm text-gray-600 mt-2">
          设置 darkMode: 'class' 后，在父容器添加 className="dark"，
          子元素的 dark: 前缀样式就会生效。
        </Text>
      </Section>

      {/* ========== 切换开关 ========== */}
      <Section title="2. 暗色模式切换">
        <View className="flex-row items-center justify-between bg-gray-100 p-4 rounded-lg">
          <Text className="text-base font-medium text-gray-700">
            {isDark ? '🌙 暗色模式' : '☀️ 亮色模式'}
          </Text>
          <Switch
            value={isDark}
            onValueChange={setIsDark}
            trackColor={{false: '#d1d5db', true: '#6366f1'}}
            thumbColor="#ffffff"
          />
        </View>
        <Text className="text-xs text-gray-400 mt-1">
          切换后查看下方所有示例的变化
        </Text>
      </Section>

      {/* ========== dark: 前缀基础 ========== */}
      <Section title="3. dark: 前缀基础用法">
        <Text className="text-sm text-gray-600 mb-2">
          在任何工具类前加 dark: 前缀，指定暗色模式下的样式
        </Text>

        <DarkModeContainer isDark={isDark}>
          <View className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <Text className="text-gray-900 dark:text-white text-base font-semibold">
              标题文字
            </Text>
            <Text className="text-gray-600 dark:text-gray-300 text-sm mt-1">
              副标题描述文字
            </Text>
            <Text className="text-gray-400 dark:text-gray-500 text-xs mt-2">
              辅助说明文字
            </Text>
          </View>
        </DarkModeContainer>

        <View className="bg-gray-50 p-3 rounded-lg mt-3">
          <Text className="text-xs text-gray-500 font-mono">
            {`<View className="bg-white dark:bg-gray-900">
  <Text className="text-gray-900 dark:text-white">
    标题文字
  </Text>
</View>`}
          </Text>
        </View>
      </Section>

      {/* ========== 暗色适配策略 ========== */}
      <Section title="4. 暗色适配策略">
        <Text className="text-sm text-gray-600 mb-2">
          不是简单反转颜色，而是有策略地选择暗色模式配色
        </Text>

        <DarkModeContainer isDark={isDark}>
          <View className="space-y-3">
            {/* 背景层次 */}
            <View>
              <Text className="text-xs text-gray-500 mb-1">背景层次（由深到浅）</Text>
              <View className="bg-white dark:bg-gray-950 p-3 rounded-lg">
                <Text className="text-gray-700 dark:text-gray-200 text-xs">
                  Level 0: bg-white → dark:bg-gray-950
                </Text>
                <View className="bg-gray-50 dark:bg-gray-900 p-2 rounded mt-2">
                  <Text className="text-gray-700 dark:text-gray-200 text-xs">
                    Level 1: bg-gray-50 → dark:bg-gray-900
                  </Text>
                  <View className="bg-gray-100 dark:bg-gray-800 p-2 rounded mt-2">
                    <Text className="text-gray-700 dark:text-gray-200 text-xs">
                      Level 2: bg-gray-100 → dark:bg-gray-800
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* 文字层次 */}
            <View>
              <Text className="text-xs text-gray-500 mb-1">文字层次</Text>
              <View className="bg-white dark:bg-gray-900 p-3 rounded-lg">
                <Text className="text-gray-900 dark:text-white text-base font-bold">
                  主要文字 (900 → white)
                </Text>
                <Text className="text-gray-600 dark:text-gray-300 text-sm">
                  次要文字 (600 → 300)
                </Text>
                <Text className="text-gray-400 dark:text-gray-500 text-xs">
                  辅助文字 (400 → 500)
                </Text>
              </View>
            </View>

            {/* 边框 */}
            <View>
              <Text className="text-xs text-gray-500 mb-1">边框适配</Text>
              <View className="bg-white dark:bg-gray-900 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                <Text className="text-gray-700 dark:text-gray-300 text-sm">
                  border-gray-200 → dark:border-gray-700
                </Text>
              </View>
            </View>
          </View>
        </DarkModeContainer>
      </Section>

      {/* ========== 彩色组件的暗色适配 ========== */}
      <Section title="5. 彩色组件的暗色适配">
        <DarkModeContainer isDark={isDark}>
          <View className="space-y-3">
            {/* 提示框 */}
            <View className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 p-3 rounded-lg">
              <Text className="text-blue-800 dark:text-blue-200 text-sm font-medium">
                ℹ️ 信息提示
              </Text>
              <Text className="text-blue-600 dark:text-blue-300 text-xs mt-1">
                暗色模式下使用更深的底色 + 更亮的文字
              </Text>
            </View>

            <View className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 p-3 rounded-lg">
              <Text className="text-green-800 dark:text-green-200 text-sm font-medium">
                ✅ 成功提示
              </Text>
            </View>

            <View className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 p-3 rounded-lg">
              <Text className="text-red-800 dark:text-red-200 text-sm font-medium">
                ❌ 错误提示
              </Text>
            </View>
          </View>
        </DarkModeContainer>
      </Section>

      {/* ========== 实战：设置页面 ========== */}
      <Section title="6. 实战示例：设置页面">
        <DarkModeContainer isDark={isDark}>
          <View className="bg-gray-50 dark:bg-gray-950 rounded-2xl overflow-hidden">
            {/* 用户头部 */}
            <View className="bg-white dark:bg-gray-900 p-4 flex-row items-center mb-2">
              <View className="w-14 h-14 rounded-full bg-blue-500 dark:bg-blue-600 items-center justify-center">
                <Text className="text-white font-bold text-xl">J</Text>
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-base font-semibold text-gray-900 dark:text-white">
                  Justin Liang
                </Text>
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  justin@example.com
                </Text>
              </View>
              <Text className="text-gray-400 dark:text-gray-600 text-lg">›</Text>
            </View>

            {/* 设置列表 */}
            <View className="bg-white dark:bg-gray-900">
              {[
                {icon: '🔔', name: '通知设置', value: '已开启'},
                {icon: '🌍', name: '语言', value: '中文'},
                {icon: '🔒', name: '隐私', value: ''},
                {icon: '💾', name: '存储空间', value: '2.3 GB'},
              ].map((item, index) => (
                <View
                  key={item.name}
                  className={`flex-row items-center px-4 py-3 ${
                    index > 0
                      ? 'border-t border-gray-100 dark:border-gray-800'
                      : ''
                  }`}>
                  <Text className="text-lg mr-3">{item.icon}</Text>
                  <Text className="flex-1 text-sm text-gray-700 dark:text-gray-200">
                    {item.name}
                  </Text>
                  {item.value ? (
                    <Text className="text-sm text-gray-400 dark:text-gray-500 mr-1">
                      {item.value}
                    </Text>
                  ) : null}
                  <Text className="text-gray-300 dark:text-gray-600">›</Text>
                </View>
              ))}
            </View>

            {/* 危险操作 */}
            <View className="bg-white dark:bg-gray-900 mt-2">
              <Pressable className="px-4 py-3 items-center active:bg-red-50 dark:active:bg-red-950">
                <Text className="text-red-500 dark:text-red-400 text-sm font-medium">
                  退出登录
                </Text>
              </Pressable>
            </View>

            {/* 版本信息 */}
            <View className="items-center py-4">
              <Text className="text-xs text-gray-400 dark:text-gray-600">
                版本 1.0.0
              </Text>
            </View>
          </View>
        </DarkModeContainer>
      </Section>
    </LessonShell>
  );
}
