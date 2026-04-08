import React from 'react';
import {Text, View} from 'react-native';
import LessonShell, {Section} from '../components/LessonShell';

export default function Lesson03_ColorsTypography() {
  return (
    <LessonShell title="第 3 课：颜色与文字">
      {/* ========== 调色板 ========== */}
      <Section title="1. Tailwind 调色板（色阶 50~900）">
        <Text className="text-sm text-gray-600 mb-2">
          每种颜色有 10 个色阶，数字越大颜色越深
        </Text>
        {[
          {
            name: 'Red',
            colors: [
              'bg-red-50', 'bg-red-100', 'bg-red-200', 'bg-red-300',
              'bg-red-400', 'bg-red-500', 'bg-red-600', 'bg-red-700',
              'bg-red-800', 'bg-red-900',
            ],
          },
          {
            name: 'Blue',
            colors: [
              'bg-blue-50', 'bg-blue-100', 'bg-blue-200', 'bg-blue-300',
              'bg-blue-400', 'bg-blue-500', 'bg-blue-600', 'bg-blue-700',
              'bg-blue-800', 'bg-blue-900',
            ],
          },
          {
            name: 'Green',
            colors: [
              'bg-green-50', 'bg-green-100', 'bg-green-200', 'bg-green-300',
              'bg-green-400', 'bg-green-500', 'bg-green-600', 'bg-green-700',
              'bg-green-800', 'bg-green-900',
            ],
          },
          {
            name: 'Purple',
            colors: [
              'bg-purple-50', 'bg-purple-100', 'bg-purple-200', 'bg-purple-300',
              'bg-purple-400', 'bg-purple-500', 'bg-purple-600', 'bg-purple-700',
              'bg-purple-800', 'bg-purple-900',
            ],
          },
          {
            name: 'Amber',
            colors: [
              'bg-amber-50', 'bg-amber-100', 'bg-amber-200', 'bg-amber-300',
              'bg-amber-400', 'bg-amber-500', 'bg-amber-600', 'bg-amber-700',
              'bg-amber-800', 'bg-amber-900',
            ],
          },
        ].map(palette => (
          <View key={palette.name} className="mb-3">
            <Text className="text-xs text-gray-500 mb-1">{palette.name}</Text>
            <View className="flex-row">
              {palette.colors.map(c => (
                <View key={c} className={`${c} flex-1 h-8 rounded-sm`} />
              ))}
            </View>
          </View>
        ))}
      </Section>

      {/* ========== 背景色与文字色搭配 ========== */}
      <Section title="2. 背景色 + 文字色搭配">
        <View className="space-y-2">
          <View className="bg-blue-100 p-3 rounded-lg">
            <Text className="text-blue-800">bg-blue-100 + text-blue-800（信息提示）</Text>
          </View>
          <View className="bg-green-100 p-3 rounded-lg">
            <Text className="text-green-800">bg-green-100 + text-green-800（成功提示）</Text>
          </View>
          <View className="bg-red-100 p-3 rounded-lg">
            <Text className="text-red-800">bg-red-100 + text-red-800（错误提示）</Text>
          </View>
          <View className="bg-yellow-100 p-3 rounded-lg">
            <Text className="text-yellow-800">bg-yellow-100 + text-yellow-800（警告提示）</Text>
          </View>
          <View className="bg-gray-900 p-3 rounded-lg">
            <Text className="text-gray-100">bg-gray-900 + text-gray-100（深色背景）</Text>
          </View>
        </View>
      </Section>

      {/* ========== 透明度 ========== */}
      <Section title="3. opacity 透明度">
        <View className="flex-row space-x-2">
          {[
            {cls: 'opacity-100', label: '100'},
            {cls: 'opacity-75', label: '75'},
            {cls: 'opacity-50', label: '50'},
            {cls: 'opacity-25', label: '25'},
          ].map(item => (
            <View key={item.cls} className="items-center">
              <View
                className={`${item.cls} bg-blue-600 w-16 h-16 rounded-lg items-center justify-center`}>
                <Text className="text-white text-xs font-bold">{item.label}%</Text>
              </View>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== 字号 ========== */}
      <Section title="4. 字号（text-xs ~ text-4xl）">
        <View className="space-y-1 bg-gray-50 p-3 rounded-lg">
          <Text className="text-xs text-gray-700">text-xs（12px）- 最小字号，用于辅助说明</Text>
          <Text className="text-sm text-gray-700">text-sm（14px）- 小字号，用于次要信息</Text>
          <Text className="text-base text-gray-700">text-base（16px）- 基础字号，正文默认</Text>
          <Text className="text-lg text-gray-700">text-lg（18px）- 稍大，用于小标题</Text>
          <Text className="text-xl text-gray-700">text-xl（20px）- 大字号</Text>
          <Text className="text-2xl text-gray-700">text-2xl（24px）- 标题</Text>
          <Text className="text-3xl text-gray-700">text-3xl（30px）- 大标题</Text>
          <Text className="text-4xl text-gray-700">text-4xl（36px）</Text>
        </View>
      </Section>

      {/* ========== 字重 ========== */}
      <Section title="5. 字重（font-thin ~ font-black）">
        <View className="space-y-1 bg-gray-50 p-3 rounded-lg">
          <Text className="font-thin text-base text-gray-700">font-thin（100）</Text>
          <Text className="font-extralight text-base text-gray-700">font-extralight（200）</Text>
          <Text className="font-light text-base text-gray-700">font-light（300）</Text>
          <Text className="font-normal text-base text-gray-700">font-normal（400）- 默认</Text>
          <Text className="font-medium text-base text-gray-700">font-medium（500）</Text>
          <Text className="font-semibold text-base text-gray-700">font-semibold（600）</Text>
          <Text className="font-bold text-base text-gray-700">font-bold（700）</Text>
          <Text className="font-extrabold text-base text-gray-700">font-extrabold（800）</Text>
          <Text className="font-black text-base text-gray-700">font-black（900）</Text>
        </View>
      </Section>

      {/* ========== 文字修饰 ========== */}
      <Section title="6. 文字修饰">
        <View className="space-y-2 bg-gray-50 p-3 rounded-lg">
          <Text className="underline text-base text-gray-700">underline 下划线</Text>
          <Text className="line-through text-base text-gray-700">line-through 删除线</Text>
          <Text className="uppercase text-base text-gray-700">uppercase 大写</Text>
          <Text className="lowercase text-base text-gray-700">LOWERCASE 小写</Text>
          <Text className="capitalize text-base text-gray-700">capitalize each word 首字母大写</Text>
          <Text className="italic text-base text-gray-700">italic 斜体</Text>
        </View>
      </Section>

      {/* ========== 文字对齐 ========== */}
      <Section title="7. 文字对齐（text-left/center/right）">
        <View className="space-y-2 bg-gray-50 p-3 rounded-lg">
          <Text className="text-left text-base text-gray-700 bg-blue-50 p-2 rounded">
            text-left 左对齐（默认）
          </Text>
          <Text className="text-center text-base text-gray-700 bg-blue-50 p-2 rounded">
            text-center 居中
          </Text>
          <Text className="text-right text-base text-gray-700 bg-blue-50 p-2 rounded">
            text-right 右对齐
          </Text>
        </View>
      </Section>

      {/* ========== 行高与字间距 ========== */}
      <Section title="8. 行高（leading）与字间距（tracking）">
        <Text className="text-sm text-gray-600 mb-2">行高对比：</Text>
        <View className="space-y-3">
          {[
            {cls: 'leading-tight', label: 'leading-tight（1.25）'},
            {cls: 'leading-normal', label: 'leading-normal（1.5）'},
            {cls: 'leading-loose', label: 'leading-loose（2）'},
          ].map(item => (
            <View key={item.cls} className="bg-gray-50 p-2 rounded">
              <Text className="text-xs text-gray-400 mb-1">{item.label}</Text>
              <Text className={`${item.cls} text-sm text-gray-700`}>
                这是一段示例文字，用来展示不同行高的效果。NativeWind 让你在 React Native 中使用 Tailwind CSS 的行高工具类。
              </Text>
            </View>
          ))}
        </View>

        <Text className="text-sm text-gray-600 mt-4 mb-2">字间距对比：</Text>
        <View className="space-y-2">
          {[
            {cls: 'tracking-tighter', label: 'tracking-tighter'},
            {cls: 'tracking-tight', label: 'tracking-tight'},
            {cls: 'tracking-normal', label: 'tracking-normal'},
            {cls: 'tracking-wide', label: 'tracking-wide'},
            {cls: 'tracking-wider', label: 'tracking-wider'},
            {cls: 'tracking-widest', label: 'tracking-widest'},
          ].map(item => (
            <View key={item.cls} className="bg-gray-50 p-2 rounded flex-row justify-between">
              <Text className={`${item.cls} text-sm text-gray-700`}>
                ABCDEFG 字间距示例
              </Text>
              <Text className="text-xs text-gray-400">{item.label}</Text>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== 实战：文章排版 ========== */}
      <Section title="9. 实战示例：文章排版">
        <View className="bg-white rounded-xl p-5 border border-gray-200">
          <Text className="text-2xl font-bold text-gray-900 mb-1">
            NativeWind 入门指南
          </Text>
          <Text className="text-sm text-gray-400 mb-4">
            2024 年 1 月 · 阅读时间 5 分钟
          </Text>
          <Text className="text-base text-gray-700 leading-relaxed mb-3">
            NativeWind 是一个将 Tailwind CSS 带入 React Native 的工具库。
            它让你可以使用熟悉的 className 语法来编写样式，而不需要手动创建 StyleSheet 对象。
          </Text>
          <Text className="text-base text-gray-700 leading-relaxed mb-4">
            通过 NativeWind，你可以快速构建美观的移动端界面，同时享受 Tailwind CSS
            带来的开发效率提升。
          </Text>

          {/* 引用块 */}
          <View className="border-l-4 border-blue-500 bg-blue-50 pl-4 py-3 mb-4 rounded-r">
            <Text className="text-sm text-blue-900 italic leading-relaxed">
              "Write once, style everywhere. NativeWind bridges the gap between
              web and mobile styling."
            </Text>
            <Text className="text-xs text-blue-600 mt-2 font-medium">
              — NativeWind 官方文档
            </Text>
          </View>

          <Text className="text-lg font-semibold text-gray-800 mb-2">
            核心优势
          </Text>
          <Text className="text-base text-gray-700 leading-relaxed">
            1. 使用 className 代替 StyleSheet{'\n'}
            2. 支持 Tailwind CSS 大部分工具类{'\n'}
            3. 零运行时开销（编译时处理）{'\n'}
            4. 完善的 TypeScript 支持
          </Text>
        </View>
      </Section>
    </LessonShell>
  );
}
