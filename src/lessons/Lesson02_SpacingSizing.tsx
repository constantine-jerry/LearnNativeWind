import React from 'react';
import {Text, View} from 'react-native';
import LessonShell, {Section} from '../components/LessonShell';

export default function Lesson02_SpacingSizing() {
  return (
    <LessonShell title="第 2 课：间距与尺寸">
      {/* ========== Padding 可视化 ========== */}
      <Section title="1. padding 内边距可视化">
        <Text className="text-sm text-gray-600 mb-2">
          外层蓝色 = padding 区域，内层白色 = 内容区域
        </Text>
        <View className="flex-row flex-wrap" style={{gap: 12}}>
          {['p-1', 'p-2', 'p-4', 'p-6', 'p-8'].map(cls => (
            <View key={cls} className="items-center">
              <View className={`${cls} bg-blue-400 rounded`}>
                <View className="bg-white w-8 h-8 rounded" />
              </View>
              <Text className="text-xs text-gray-500 mt-1">{cls}</Text>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== 方向 padding ========== */}
      <Section title="2. 方向 padding（px/py/pt/pb/pl/pr）">
        <Text className="text-sm text-gray-600 mb-2">
          只在特定方向添加内边距
        </Text>
        <View className="flex-row flex-wrap" style={{gap: 12}}>
          {[
            {cls: 'pt-4', label: 'pt-4'},
            {cls: 'pb-4', label: 'pb-4'},
            {cls: 'pl-4', label: 'pl-4'},
            {cls: 'pr-4', label: 'pr-4'},
            {cls: 'px-4', label: 'px-4'},
            {cls: 'py-4', label: 'py-4'},
          ].map(item => (
            <View key={item.cls} className="items-center">
              <View className={`${item.cls} bg-green-400 rounded`}>
                <View className="bg-white w-8 h-8 rounded" />
              </View>
              <Text className="text-xs text-gray-500 mt-1">{item.label}</Text>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== Margin 可视化 ========== */}
      <Section title="3. margin 外边距">
        <Text className="text-sm text-gray-600 mb-2">
          灰色背景 = 容器，方块之间的间距由 margin 控制
        </Text>
        <View className="bg-gray-100 rounded-lg p-2">
          <View className="bg-orange-400 h-8 rounded mb-1 items-center justify-center">
            <Text className="text-white text-xs">mb-1</Text>
          </View>
          <View className="bg-orange-500 h-8 rounded mb-2 items-center justify-center">
            <Text className="text-white text-xs">mb-2</Text>
          </View>
          <View className="bg-orange-600 h-8 rounded mb-4 items-center justify-center">
            <Text className="text-white text-xs">mb-4</Text>
          </View>
          <View className="bg-orange-700 h-8 rounded mb-8 items-center justify-center">
            <Text className="text-white text-xs">mb-8</Text>
          </View>
          <View className="bg-orange-800 h-8 rounded items-center justify-center">
            <Text className="text-white text-xs">最后一个（无 margin）</Text>
          </View>
        </View>
      </Section>

      {/* ========== 方向 margin ========== */}
      <Section title="4. 方向 margin（mx/my/mt/ml 等）">
        <Text className="text-sm text-gray-600 mb-2">
          mx-auto 可以实现水平居中（类似 CSS 的 margin: 0 auto）
        </Text>
        <View className="bg-gray-100 rounded-lg p-2">
          <View className="bg-purple-500 w-32 h-8 rounded mx-auto items-center justify-center">
            <Text className="text-white text-xs">mx-auto 居中</Text>
          </View>
        </View>

        <Text className="text-sm text-gray-600 mt-3 mb-2">
          ml-auto 推到右边（类似 CSS 的 margin-left: auto）
        </Text>
        <View className="bg-gray-100 rounded-lg p-2">
          <View className="bg-purple-600 w-24 h-8 rounded ml-auto items-center justify-center">
            <Text className="text-white text-xs">ml-auto</Text>
          </View>
        </View>
      </Section>

      {/* ========== 负 margin ========== */}
      <Section title="5. 负 margin（-m）">
        <Text className="text-sm text-gray-600 mb-2">
          负 margin 让元素往反方向偏移，可以实现重叠效果
        </Text>
        <View className="bg-gray-100 rounded-lg p-4">
          <View className="bg-red-400 w-20 h-20 rounded items-center justify-center">
            <Text className="text-white text-xs">基准</Text>
          </View>
          <View className="-mt-4 ml-8 bg-red-600 w-20 h-20 rounded items-center justify-center">
            <Text className="text-white text-xs">-mt-4</Text>
          </View>
        </View>
      </Section>

      {/* ========== 宽度 ========== */}
      <Section title="6. 宽度（w-full, w-1/2, w-1/3）">
        <View className="bg-gray-100 rounded-lg p-2 space-y-2">
          <View className="w-full bg-cyan-500 h-8 rounded items-center justify-center">
            <Text className="text-white text-xs">w-full (100%)</Text>
          </View>
          <View className="flex-row space-x-2">
            <View className="w-1/2 bg-cyan-600 h-8 rounded items-center justify-center">
              <Text className="text-white text-xs">w-1/2</Text>
            </View>
            <View className="w-1/2 bg-cyan-700 h-8 rounded items-center justify-center">
              <Text className="text-white text-xs">w-1/2</Text>
            </View>
          </View>
          <View className="flex-row space-x-2">
            <View className="w-1/3 bg-cyan-500 h-8 rounded items-center justify-center">
              <Text className="text-white text-xs">w-1/3</Text>
            </View>
            <View className="w-1/3 bg-cyan-600 h-8 rounded items-center justify-center">
              <Text className="text-white text-xs">w-1/3</Text>
            </View>
            <View className="w-1/3 bg-cyan-700 h-8 rounded items-center justify-center">
              <Text className="text-white text-xs">w-1/3</Text>
            </View>
          </View>
          <View className="flex-row space-x-2">
            <View className="w-2/3 bg-cyan-600 h-8 rounded items-center justify-center">
              <Text className="text-white text-xs">w-2/3</Text>
            </View>
            <View className="w-1/3 bg-cyan-800 h-8 rounded items-center justify-center">
              <Text className="text-white text-xs">w-1/3</Text>
            </View>
          </View>
        </View>
      </Section>

      {/* ========== 固定高度 ========== */}
      <Section title="7. 固定高度（h-8, h-16, h-32, h-64）">
        <View className="flex-row items-end space-x-3 bg-gray-100 p-3 rounded-lg">
          {[
            {cls: 'h-8', label: 'h-8'},
            {cls: 'h-16', label: 'h-16'},
            {cls: 'h-24', label: 'h-24'},
            {cls: 'h-32', label: 'h-32'},
          ].map(item => (
            <View key={item.cls} className="items-center">
              <View
                className={`${item.cls} w-14 bg-emerald-500 rounded items-center justify-end pb-1`}>
                <Text className="text-white text-xs">{item.label}</Text>
              </View>
            </View>
          ))}
        </View>
      </Section>

      {/* ========== space-x / space-y ========== */}
      <Section title="8. space-x / space-y（子元素间距）">
        <Text className="text-sm text-gray-600 mb-2">
          space-x-4: 水平方向每个子元素之间间距 16px
        </Text>
        <View className="flex-row space-x-4 bg-gray-100 p-3 rounded-lg mb-3">
          <View className="bg-rose-500 w-12 h-12 rounded" />
          <View className="bg-rose-500 w-12 h-12 rounded" />
          <View className="bg-rose-500 w-12 h-12 rounded" />
        </View>

        <Text className="text-sm text-gray-600 mb-2">
          space-y-4: 垂直方向每个子元素之间间距 16px
        </Text>
        <View className="space-y-4 bg-gray-100 p-3 rounded-lg">
          <View className="bg-rose-600 h-8 rounded" />
          <View className="bg-rose-600 h-8 rounded" />
          <View className="bg-rose-600 h-8 rounded" />
        </View>
      </Section>

      {/* ========== 实战：表单布局 ========== */}
      <Section title="9. 实战示例：表单布局">
        <View className="bg-gray-50 rounded-xl p-4 space-y-4">
          {/* 用户名 */}
          <View>
            <Text className="text-sm font-medium text-gray-700 mb-1">
              用户名
            </Text>
            <View className="bg-white border border-gray-300 rounded-lg px-3 py-2">
              <Text className="text-gray-400">请输入用户名</Text>
            </View>
          </View>

          {/* 邮箱 */}
          <View>
            <Text className="text-sm font-medium text-gray-700 mb-1">
              邮箱
            </Text>
            <View className="bg-white border border-gray-300 rounded-lg px-3 py-2">
              <Text className="text-gray-400">请输入邮箱</Text>
            </View>
          </View>

          {/* 两列布局 */}
          <View className="flex-row space-x-3">
            <View className="flex-1">
              <Text className="text-sm font-medium text-gray-700 mb-1">
                姓
              </Text>
              <View className="bg-white border border-gray-300 rounded-lg px-3 py-2">
                <Text className="text-gray-400">姓</Text>
              </View>
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-gray-700 mb-1">
                名
              </Text>
              <View className="bg-white border border-gray-300 rounded-lg px-3 py-2">
                <Text className="text-gray-400">名</Text>
              </View>
            </View>
          </View>

          {/* 提交按钮 */}
          <View className="bg-blue-600 rounded-lg py-3 items-center mt-2">
            <Text className="text-white font-semibold">提交</Text>
          </View>
        </View>
      </Section>
    </LessonShell>
  );
}
