import React from 'react';
import {Pressable, Text, View} from 'react-native';
import LessonShell, {Section} from '../components/LessonShell';

export default function Lesson06_CustomTheme() {
  return (
    <LessonShell title="第 6 课：自定义主题">
      {/* ========== 配置说明 ========== */}
      <Section title="1. tailwind.config.js 配置方式">
        <Text className="text-sm text-gray-600 mb-2">
          在 tailwind.config.js 的 theme.extend 中添加自定义值
        </Text>
        <View className="bg-gray-900 p-4 rounded-lg">
          <Text className="text-green-400 text-xs font-mono">
            {`// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        secondary: '#6366f1',
        accent: '#f59e0b',
        brand: '#e11d48',
      },
      spacing: {
        '18': '4.5rem',    // 72px
        '72': '18rem',     // 288px
      },
      fontSize: {
        'xxs': '10px',
        'hero': '48px',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
};`}
          </Text>
        </View>

        <View className="bg-amber-50 border border-amber-200 p-3 rounded-lg mt-3">
          <Text className="text-amber-800 text-sm font-medium">
            ⚠️ extend vs 直接覆盖
          </Text>
          <Text className="text-amber-700 text-xs mt-1">
            theme.extend.colors → 保留默认颜色 + 添加新颜色{'\n'}
            theme.colors → 完全替换，默认颜色将不可用
          </Text>
        </View>
      </Section>

      {/* ========== 自定义颜色展示 ========== */}
      <Section title="2. 自定义品牌色（本项目已配置）">
        <Text className="text-sm text-gray-600 mb-2">
          以下颜色已在 tailwind.config.js 中配置
        </Text>

        {/* Primary 色阶 */}
        <Text className="text-xs text-gray-500 mb-1 mt-2">primary（主色）</Text>
        <View className="flex-row">
          <View className="flex-1 h-10 bg-primary-50 items-center justify-center">
            <Text className="text-xs text-primary-700">50</Text>
          </View>
          <View className="flex-1 h-10 bg-primary-100 items-center justify-center">
            <Text className="text-xs text-primary-700">100</Text>
          </View>
          <View className="flex-1 h-10 bg-primary-500 items-center justify-center">
            <Text className="text-xs text-white">500</Text>
          </View>
          <View className="flex-1 h-10 bg-primary-600 items-center justify-center">
            <Text className="text-xs text-white">600</Text>
          </View>
          <View className="flex-1 h-10 bg-primary-700 items-center justify-center">
            <Text className="text-xs text-white">700</Text>
          </View>
        </View>

        {/* Secondary / Accent / Brand */}
        <Text className="text-xs text-gray-500 mb-1 mt-3">单色值</Text>
        <View className="flex-row space-x-2">
          <View className="flex-1 h-12 bg-secondary rounded-lg items-center justify-center">
            <Text className="text-white text-xs font-bold">secondary</Text>
          </View>
          <View className="flex-1 h-12 bg-accent rounded-lg items-center justify-center">
            <Text className="text-white text-xs font-bold">accent</Text>
          </View>
          <View className="flex-1 h-12 bg-brand rounded-lg items-center justify-center">
            <Text className="text-white text-xs font-bold">brand</Text>
          </View>
        </View>
      </Section>

      {/* ========== 自定义间距 ========== */}
      <Section title="3. 自定义间距">
        <Text className="text-sm text-gray-600 mb-2">
          spacing-18（72px）和 spacing-72（288px）
        </Text>
        <View className="bg-gray-100 rounded-lg p-3">
          <View className="bg-primary-500 h-8 w-18 rounded items-center justify-center mb-2">
            <Text className="text-white text-xs">w-18</Text>
          </View>
          <View className="bg-primary-600 p-18 rounded items-center justify-center">
            <Text className="text-white text-xs">p-18（内边距 72px）</Text>
          </View>
        </View>
      </Section>

      {/* ========== 自定义字号 ========== */}
      <Section title="4. 自定义字号">
        <View className="space-y-2 bg-gray-50 p-3 rounded-lg">
          <View className="flex-row items-baseline justify-between">
            <Text className="text-xxs text-gray-700">text-xxs（10px）极小字号</Text>
            <Text className="text-xs text-gray-400">自定义</Text>
          </View>
          <View className="flex-row items-baseline justify-between">
            <Text className="text-xs text-gray-700">text-xs（12px）默认最小</Text>
            <Text className="text-xs text-gray-400">内置</Text>
          </View>
          <Text className="text-hero text-gray-900 font-bold mt-2">
            Hero 标题
          </Text>
          <Text className="text-xs text-gray-400">
            text-hero（48px）自定义大标题字号
          </Text>
        </View>
      </Section>

      {/* ========== 自定义圆角 ========== */}
      <Section title="5. 自定义圆角">
        <View className="flex-row space-x-3">
          <View className="items-center">
            <View className="bg-secondary w-16 h-16 rounded-2xl items-center justify-center">
              <Text className="text-white text-xs">2xl</Text>
            </View>
            <Text className="text-xs text-gray-500 mt-1">内置</Text>
          </View>
          <View className="items-center">
            <View className="bg-brand w-16 h-16 rounded-4xl items-center justify-center">
              <Text className="text-white text-xs">4xl</Text>
            </View>
            <Text className="text-xs text-gray-500 mt-1">自定义</Text>
          </View>
        </View>
      </Section>

      {/* ========== 实战：品牌风格按钮组 ========== */}
      <Section title="6. 实战示例：品牌风格按钮组">
        <View className="space-y-3">
          {/* Primary 填充按钮 */}
          <Pressable className="bg-primary-600 active:bg-primary-700 py-3 rounded-lg items-center">
            <Text className="text-white font-semibold text-base">
              Primary 主按钮
            </Text>
          </Pressable>

          {/* Secondary 按钮 */}
          <Pressable className="bg-secondary active:opacity-80 py-3 rounded-lg items-center">
            <Text className="text-white font-semibold text-base">
              Secondary 次要按钮
            </Text>
          </Pressable>

          {/* Outline 按钮 */}
          <Pressable className="border-2 border-primary-500 active:bg-primary-50 py-3 rounded-lg items-center">
            <Text className="text-primary-600 font-semibold text-base">
              Outline 描边按钮
            </Text>
          </Pressable>

          {/* Accent 小按钮 */}
          <View className="flex-row space-x-2">
            <Pressable className="bg-accent active:opacity-80 px-4 py-2 rounded-full">
              <Text className="text-white font-medium text-sm">Accent</Text>
            </Pressable>
            <Pressable className="bg-brand active:opacity-80 px-4 py-2 rounded-full">
              <Text className="text-white font-medium text-sm">Brand</Text>
            </Pressable>
            <Pressable className="bg-gray-200 active:bg-gray-300 px-4 py-2 rounded-full">
              <Text className="text-gray-700 font-medium text-sm">Ghost</Text>
            </Pressable>
          </View>
        </View>
      </Section>

      {/* ========== 实战：品牌风格卡片 ========== */}
      <Section title="7. 实战示例：品牌风格卡片">
        <View className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {/* 卡片头部 */}
          <View className="bg-primary-600 px-5 py-4">
            <Text className="text-white font-bold text-lg">Pro 会员计划</Text>
            <Text className="text-primary-100 text-sm mt-1">
              解锁全部高级功能
            </Text>
          </View>

          {/* 卡片内容 */}
          <View className="p-5">
            <View className="flex-row items-baseline mb-4">
              <Text className="text-hero font-black text-gray-900">¥99</Text>
              <Text className="text-sm text-gray-500 ml-1">/月</Text>
            </View>

            {/* 特性列表 */}
            {[
              '无限制项目数量',
              '高级分析面板',
              '团队协作功能',
              '优先客服支持',
            ].map(feature => (
              <View key={feature} className="flex-row items-center mb-2">
                <View className="w-5 h-5 bg-green-100 rounded-full items-center justify-center mr-2">
                  <Text className="text-green-600 text-xs">✓</Text>
                </View>
                <Text className="text-sm text-gray-700">{feature}</Text>
              </View>
            ))}

            {/* CTA 按钮 */}
            <Pressable className="bg-accent active:opacity-80 mt-4 py-3 rounded-xl items-center">
              <Text className="text-white font-bold text-base">
                立即升级
              </Text>
            </Pressable>
          </View>
        </View>
      </Section>
    </LessonShell>
  );
}
