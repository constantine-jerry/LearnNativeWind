import React from 'react';
import {Text, View} from 'react-native';
import LessonShell, {Section} from '../components/LessonShell';

// 辅助：彩色方块
function Box({
  color,
  label,
  className: extra = '',
}: {
  color: string;
  label?: string;
  className?: string;
}) {
  return (
    <View className={`${color} w-12 h-12 items-center justify-center rounded ${extra}`}>
      {label ? <Text className="text-white text-xs font-bold">{label}</Text> : null}
    </View>
  );
}

export default function Lesson01_FlexboxLayout() {
  return (
    <LessonShell title="第 1 课：布局基础 - Flexbox">
      {/* ========== flex 容器方向 ========== */}
      <Section title="1. flex-row vs flex-col（主轴方向）">
        <Text className="text-sm text-gray-600 mb-2">
          flex-row: 子元素水平排列（默认 flex-col 是垂直排列）
        </Text>
        <View className="flex-row space-x-2 mb-4 bg-gray-100 p-3 rounded-lg">
          <Box color="bg-blue-500" label="1" />
          <Box color="bg-green-500" label="2" />
          <Box color="bg-purple-500" label="3" />
        </View>

        <Text className="text-sm text-gray-600 mb-2">
          flex-col: 子元素垂直排列
        </Text>
        <View className="flex-col space-y-2 bg-gray-100 p-3 rounded-lg">
          <Box color="bg-blue-500" label="1" />
          <Box color="bg-green-500" label="2" />
          <Box color="bg-purple-500" label="3" />
        </View>
      </Section>

      {/* ========== flex-row-reverse ========== */}
      <Section title="2. flex-row-reverse（反转方向）">
        <Text className="text-sm text-gray-600 mb-2">
          flex-row-reverse: 子元素从右到左排列
        </Text>
        <View className="flex-row-reverse space-x-2 space-x-reverse bg-gray-100 p-3 rounded-lg">
          <Box color="bg-red-500" label="1" />
          <Box color="bg-orange-500" label="2" />
          <Box color="bg-yellow-500" label="3" />
        </View>
      </Section>

      {/* ========== flex-wrap ========== */}
      <Section title="3. flex-wrap（换行）">
        <Text className="text-sm text-gray-600 mb-2">
          flex-wrap: 子元素超出容器宽度时自动换行
        </Text>
        <View className="flex-row flex-wrap bg-gray-100 p-3 rounded-lg" style={{gap: 8}}>
          <Box color="bg-blue-400" label="1" />
          <Box color="bg-blue-500" label="2" />
          <Box color="bg-blue-600" label="3" />
          <Box color="bg-blue-700" label="4" />
          <Box color="bg-blue-800" label="5" />
          <Box color="bg-blue-900" label="6" />
          <Box color="bg-indigo-500" label="7" />
        </View>
      </Section>

      {/* ========== justify-* 主轴对齐 ========== */}
      <Section title="4. justify-*（主轴对齐）">
        {[
          {cls: 'justify-start', label: 'justify-start'},
          {cls: 'justify-center', label: 'justify-center'},
          {cls: 'justify-end', label: 'justify-end'},
          {cls: 'justify-between', label: 'justify-between'},
          {cls: 'justify-around', label: 'justify-around'},
          {cls: 'justify-evenly', label: 'justify-evenly'},
        ].map(item => (
          <View key={item.cls} className="mb-3">
            <Text className="text-xs text-gray-500 mb-1">{item.label}</Text>
            <View
              className={`flex-row ${item.cls} bg-gray-100 p-2 rounded-lg h-14 items-center`}>
              <Box color="bg-teal-500" label="A" />
              <Box color="bg-teal-600" label="B" />
              <Box color="bg-teal-700" label="C" />
            </View>
          </View>
        ))}
      </Section>

      {/* ========== items-* 交叉轴对齐 ========== */}
      <Section title="5. items-*（交叉轴对齐）">
        {[
          {cls: 'items-start', label: 'items-start'},
          {cls: 'items-center', label: 'items-center'},
          {cls: 'items-end', label: 'items-end'},
          {cls: 'items-stretch', label: 'items-stretch'},
        ].map(item => (
          <View key={item.cls} className="mb-3">
            <Text className="text-xs text-gray-500 mb-1">{item.label}</Text>
            <View
              className={`flex-row ${item.cls} bg-gray-100 p-2 rounded-lg space-x-2`}
              style={{height: 80}}>
              <View className="bg-pink-400 w-12 h-6 rounded items-center justify-center">
                <Text className="text-white text-xs">短</Text>
              </View>
              <View className="bg-pink-500 w-12 h-12 rounded items-center justify-center">
                <Text className="text-white text-xs">中</Text>
              </View>
              <View className="bg-pink-600 w-12 h-16 rounded items-center justify-center">
                <Text className="text-white text-xs">高</Text>
              </View>
            </View>
          </View>
        ))}
      </Section>

      {/* ========== self-* 单项对齐 ========== */}
      <Section title="6. self-*（单项对齐覆盖）">
        <Text className="text-sm text-gray-600 mb-2">
          容器 items-center，但第二个元素 self-end（移到底部）
        </Text>
        <View
          className="flex-row items-center bg-gray-100 p-2 rounded-lg space-x-2"
          style={{height: 80}}>
          <Box color="bg-violet-500" label="默认" />
          <View className="bg-violet-700 w-12 h-12 rounded items-center justify-center self-end">
            <Text className="text-white text-xs">end</Text>
          </View>
          <View className="bg-violet-800 w-12 h-12 rounded items-center justify-center self-start">
            <Text className="text-white text-xs">start</Text>
          </View>
        </View>
      </Section>

      {/* ========== flex-1 比例分配 ========== */}
      <Section title="7. flex-1 / flex-2 比例分配">
        <Text className="text-sm text-gray-600 mb-2">
          flex-1 的元素平分剩余空间；用 style 设置不同 flexGrow 控制比例
        </Text>
        <Text className="text-xs text-gray-500 mb-1">三个 flex-1 均分：</Text>
        <View className="flex-row space-x-2 bg-gray-100 p-2 rounded-lg mb-3">
          <View className="flex-1 bg-amber-400 h-10 rounded items-center justify-center">
            <Text className="text-white text-xs font-bold">flex-1</Text>
          </View>
          <View className="flex-1 bg-amber-500 h-10 rounded items-center justify-center">
            <Text className="text-white text-xs font-bold">flex-1</Text>
          </View>
          <View className="flex-1 bg-amber-600 h-10 rounded items-center justify-center">
            <Text className="text-white text-xs font-bold">flex-1</Text>
          </View>
        </View>

        <Text className="text-xs text-gray-500 mb-1">
          flex: 2 / flex: 1 / flex: 1（2:1:1 比例）：
        </Text>
        <View className="flex-row space-x-2 bg-gray-100 p-2 rounded-lg">
          <View
            className="bg-amber-400 h-10 rounded items-center justify-center"
            style={{flex: 2}}>
            <Text className="text-white text-xs font-bold">flex: 2</Text>
          </View>
          <View className="flex-1 bg-amber-500 h-10 rounded items-center justify-center">
            <Text className="text-white text-xs font-bold">flex: 1</Text>
          </View>
          <View className="flex-1 bg-amber-600 h-10 rounded items-center justify-center">
            <Text className="text-white text-xs font-bold">flex: 1</Text>
          </View>
        </View>
      </Section>

      {/* ========== 实战示例：导航栏 ========== */}
      <Section title="8. 实战示例：导航栏布局">
        <Text className="text-sm text-gray-600 mb-2">
          经典三段式导航栏：左 logo + 中间标题 + 右按钮
        </Text>
        <View className="flex-row items-center justify-between bg-blue-600 px-4 py-3 rounded-lg">
          <View className="w-8 h-8 bg-white rounded-full items-center justify-center">
            <Text className="text-blue-600 font-bold text-sm">L</Text>
          </View>
          <Text className="text-white text-lg font-semibold">App 标题</Text>
          <View className="bg-blue-500 px-3 py-1 rounded-full">
            <Text className="text-white text-sm">菜单</Text>
          </View>
        </View>

        <Text className="text-sm text-gray-600 mt-4 mb-2">
          底部 Tab 栏：justify-around 均匀分布
        </Text>
        <View className="flex-row justify-around items-center bg-gray-800 py-3 rounded-lg">
          {['首页', '搜索', '消息', '我的'].map(tab => (
            <View key={tab} className="items-center">
              <View className="w-6 h-6 bg-gray-600 rounded mb-1" />
              <Text className="text-gray-300 text-xs">{tab}</Text>
            </View>
          ))}
        </View>
      </Section>
    </LessonShell>
  );
}
