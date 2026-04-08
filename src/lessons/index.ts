import {LessonMeta} from './types';
import Lesson01 from './Lesson01_FlexboxLayout';
import Lesson02 from './Lesson02_SpacingSizing';
import Lesson03 from './Lesson03_ColorsTypography';
import Lesson04 from './Lesson04_BordersRounded';
import Lesson05 from './Lesson05_PlatformStyles';
import Lesson06 from './Lesson06_CustomTheme';
import Lesson07 from './Lesson07_DarkMode';
import Lesson08 from './Lesson08_CardComponent';

export const lessons: LessonMeta[] = [
  {
    id: 'Lesson01',
    number: 1,
    title: '布局基础 - Flexbox',
    description: 'flex-row, flex-col, justify-*, items-*, flex-1, flex-wrap',
    component: Lesson01,
  },
  {
    id: 'Lesson02',
    number: 2,
    title: '间距与尺寸',
    description: 'p-*, m-*, w-*, h-*, space-x/y, 负 margin',
    component: Lesson02,
  },
  {
    id: 'Lesson03',
    number: 3,
    title: '颜色与文字',
    description: '调色板, 字号, 字重, 行高, 文字修饰, 文章排版',
    component: Lesson03,
  },
  {
    id: 'Lesson04',
    number: 4,
    title: '边框与圆角',
    description: 'border-*, rounded-*, shadow-*, 头像/标签/分割线',
    component: Lesson04,
  },
  {
    id: 'Lesson05',
    number: 5,
    title: '响应式与条件样式',
    description: 'Platform 条件, 状态驱动, Pressable, Tab 栏',
    component: Lesson05,
  },
  {
    id: 'Lesson06',
    number: 6,
    title: '自定义主题',
    description: '品牌色, 自定义间距/字号/圆角, extend vs 覆盖',
    component: Lesson06,
  },
  {
    id: 'Lesson07',
    number: 7,
    title: '暗色模式',
    description: 'dark: 前缀, 适配策略, 主题切换, 设置页面',
    component: Lesson07,
  },
  {
    id: 'Lesson08',
    number: 8,
    title: '组合实战 - 卡片组件',
    description: '用户卡, 商品卡, 通知卡, 统计仪表盘 + 暗色模式',
    component: Lesson08,
  },
];
