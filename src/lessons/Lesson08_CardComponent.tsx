import React, {useState} from 'react';
import {Pressable, Text, View} from 'react-native';
import LessonShell, {Section} from '../components/LessonShell';

function DarkModeContainer({
  isDark,
  children,
}: {
  isDark: boolean;
  children: React.ReactNode;
}) {
  return <View className={isDark ? 'dark' : ''}>{children}</View>;
}

export default function Lesson08_CardComponent() {
  const [isDark, setIsDark] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <LessonShell title="第 8 课：组合实战 - 卡片组件">
      {/* 暗色模式切换 */}
      <Pressable
        onPress={() => setIsDark(!isDark)}
        className="bg-gray-100 px-4 py-2 rounded-full self-start mb-6">
        <Text className="text-sm text-gray-600">
          {isDark ? '🌙 暗色模式' : '☀️ 亮色模式'} (点击切换)
        </Text>
      </Pressable>

      {/* ========== 用户资料卡 ========== */}
      <Section title="1. 用户资料卡">
        <DarkModeContainer isDark={isDark}>
          <View className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
            {/* 封面背景 */}
            <View className="bg-gradient-to-r h-24 bg-blue-500 dark:bg-blue-700" />

            {/* 头像区域（负 margin 上移） */}
            <View className="px-5 -mt-10">
              <View className="w-20 h-20 rounded-full bg-white dark:bg-gray-800 border-4 border-white dark:border-gray-900 items-center justify-center">
                <Text className="text-3xl">👩‍💻</Text>
              </View>
            </View>

            {/* 信息区域 */}
            <View className="px-5 pt-2 pb-5">
              <View className="flex-row items-start justify-between">
                <View className="flex-1">
                  <Text className="text-lg font-bold text-gray-900 dark:text-white">
                    Sarah Chen
                  </Text>
                  <Text className="text-sm text-gray-500 dark:text-gray-400">
                    @sarahchen · iOS Developer
                  </Text>
                </View>
                <Pressable
                  onPress={() => setIsFollowing(!isFollowing)}
                  className={`px-4 py-1.5 rounded-full mt-1 ${
                    isFollowing
                      ? 'bg-gray-200 dark:bg-gray-700'
                      : 'bg-blue-500 dark:bg-blue-600'
                  }`}>
                  <Text
                    className={`text-sm font-medium ${
                      isFollowing
                        ? 'text-gray-700 dark:text-gray-300'
                        : 'text-white'
                    }`}>
                    {isFollowing ? '已关注' : '关注'}
                  </Text>
                </Pressable>
              </View>

              <Text className="text-sm text-gray-600 dark:text-gray-300 mt-3 leading-relaxed">
                热爱 React Native 和 SwiftUI。正在用 NativeWind 构建跨平台应用。
                分享移动开发经验和心得。
              </Text>

              {/* 统计数据 */}
              <View className="flex-row mt-4 space-x-6">
                {[
                  {label: '帖子', value: '128'},
                  {label: '关注者', value: '2.4k'},
                  {label: '正在关注', value: '365'},
                ].map(stat => (
                  <View key={stat.label}>
                    <Text className="text-base font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </Text>
                    <Text className="text-xs text-gray-500 dark:text-gray-400">
                      {stat.label}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </DarkModeContainer>
      </Section>

      {/* ========== 商品卡片 ========== */}
      <Section title="2. 商品卡片">
        <DarkModeContainer isDark={isDark}>
          <View className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
            {/* 商品图片区域 */}
            <View className="bg-gray-100 dark:bg-gray-800 h-48 items-center justify-center">
              <Text className="text-6xl">🎧</Text>
              {/* 折扣标签 */}
              <View className="absolute top-3 left-3 bg-red-500 px-2 py-1 rounded-md">
                <Text className="text-white text-xs font-bold">-30%</Text>
              </View>
              {/* 收藏按钮 */}
              <Pressable className="absolute top-3 right-3 w-8 h-8 bg-white dark:bg-gray-700 rounded-full items-center justify-center shadow-sm">
                <Text className="text-sm">♡</Text>
              </Pressable>
            </View>

            {/* 商品信息 */}
            <View className="p-4">
              <Text className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                音频设备
              </Text>
              <Text className="text-base font-semibold text-gray-900 dark:text-white mt-1">
                无线降噪耳机 Pro
              </Text>

              {/* 评分 */}
              <View className="flex-row items-center mt-2">
                <Text className="text-yellow-500 text-sm">★★★★★</Text>
                <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                  4.9 (2,847 评价)
                </Text>
              </View>

              {/* 价格 */}
              <View className="flex-row items-baseline mt-3">
                <Text className="text-xl font-black text-gray-900 dark:text-white">
                  ¥699
                </Text>
                <Text className="text-sm text-gray-400 line-through ml-2">
                  ¥999
                </Text>
                <Text className="text-xs text-red-500 font-medium ml-2">
                  省 ¥300
                </Text>
              </View>

              {/* 操作按钮 */}
              <View className="flex-row space-x-2 mt-4">
                <Pressable className="flex-1 bg-accent active:opacity-80 py-2.5 rounded-xl items-center">
                  <Text className="text-white font-semibold text-sm">
                    加入购物车
                  </Text>
                </Pressable>
                <Pressable className="bg-gray-100 dark:bg-gray-800 active:opacity-80 px-4 py-2.5 rounded-xl">
                  <Text className="text-gray-700 dark:text-gray-300 font-medium text-sm">
                    立即购买
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </DarkModeContainer>
      </Section>

      {/* ========== 通知卡片 ========== */}
      <Section title="3. 通知卡片">
        <DarkModeContainer isDark={isDark}>
          <View className="space-y-2">
            {[
              {
                icon: '💬',
                title: 'Sarah 回复了你的评论',
                message: '"这个方案看起来不错！我觉得可以进一步优化布局..."',
                time: '5 分钟前',
                unread: true,
              },
              {
                icon: '❤️',
                title: 'Mike 赞了你的帖子',
                message: '"NativeWind 入门指南"',
                time: '1 小时前',
                unread: true,
              },
              {
                icon: '👥',
                title: '新的关注者',
                message: 'Alex Wang 开始关注你',
                time: '3 小时前',
                unread: false,
              },
              {
                icon: '🎉',
                title: '系统通知',
                message: '你的帖子获得了 100 个赞！',
                time: '昨天',
                unread: false,
              },
            ].map((notification, index) => (
              <Pressable
                key={index}
                className={`flex-row p-4 rounded-xl ${
                  notification.unread
                    ? 'bg-blue-50 dark:bg-blue-950'
                    : 'bg-white dark:bg-gray-900'
                } border border-gray-200 dark:border-gray-800`}>
                {/* 图标 */}
                <View
                  className={`w-10 h-10 rounded-full items-center justify-center ${
                    notification.unread
                      ? 'bg-blue-100 dark:bg-blue-900'
                      : 'bg-gray-100 dark:bg-gray-800'
                  }`}>
                  <Text className="text-lg">{notification.icon}</Text>
                </View>

                {/* 内容 */}
                <View className="flex-1 ml-3">
                  <View className="flex-row items-center justify-between">
                    <Text
                      className={`text-sm ${
                        notification.unread ? 'font-semibold' : 'font-normal'
                      } text-gray-900 dark:text-white`}>
                      {notification.title}
                    </Text>
                    {notification.unread && (
                      <View className="w-2 h-2 rounded-full bg-blue-500" />
                    )}
                  </View>
                  <Text className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {notification.message}
                  </Text>
                  <Text className="text-xs text-gray-400 dark:text-gray-600 mt-1">
                    {notification.time}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </DarkModeContainer>
      </Section>

      {/* ========== 统计仪表盘 ========== */}
      <Section title="4. 统计仪表盘">
        <DarkModeContainer isDark={isDark}>
          <View className="flex-row flex-wrap" style={{gap: 12}}>
            {[
              {
                label: '总用户',
                value: '12,845',
                change: '+12%',
                positive: true,
                color: 'bg-blue-500 dark:bg-blue-600',
                bgLight: 'bg-blue-50 dark:bg-blue-950',
              },
              {
                label: '活跃用户',
                value: '3,271',
                change: '+8%',
                positive: true,
                color: 'bg-green-500 dark:bg-green-600',
                bgLight: 'bg-green-50 dark:bg-green-950',
              },
              {
                label: '收入',
                value: '¥89.2k',
                change: '+23%',
                positive: true,
                color: 'bg-purple-500 dark:bg-purple-600',
                bgLight: 'bg-purple-50 dark:bg-purple-950',
              },
              {
                label: '退订率',
                value: '2.4%',
                change: '-0.5%',
                positive: false,
                color: 'bg-orange-500 dark:bg-orange-600',
                bgLight: 'bg-orange-50 dark:bg-orange-950',
              },
            ].map(stat => (
              <View
                key={stat.label}
                className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800"
                style={{width: '47%'}}>
                <View className="flex-row items-center justify-between mb-3">
                  <View
                    className={`w-8 h-8 rounded-lg ${stat.color} items-center justify-center`}>
                    <Text className="text-white text-xs font-bold">
                      {stat.label.charAt(0)}
                    </Text>
                  </View>
                  <View
                    className={`px-2 py-0.5 rounded-full ${stat.bgLight}`}>
                    <Text
                      className={`text-xs font-medium ${
                        stat.positive
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                      {stat.change}
                    </Text>
                  </View>
                </View>
                <Text className="text-xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </Text>
                <Text className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </DarkModeContainer>
      </Section>
    </LessonShell>
  );
}
