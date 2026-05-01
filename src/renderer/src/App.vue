<script setup lang="ts">
import { Component } from 'vue';
import { h } from 'vue'
import Versions from './components/Versions.vue'
import type { MenuOption } from 'naive-ui'
import { NIcon } from 'naive-ui'
import { RouterLink } from 'vue-router'
import { NMessageProvider } from 'naive-ui'

import {
  BookOutline as BookIcon,
  PersonOutline as PersonIcon,
  WineOutline as WineIcon
} from '@vicons/ionicons5'

const ipcHandle = (): void => window.electron.ipcRenderer.send('ping')
function renderIcon(icon: Component) {
  return () => h(NIcon, null, { default: () => h(icon) })
}

const menuOptions: MenuOption[] = [
  {
    label: () =>
      h(
        RouterLink,
        {
          to: {
            name: 'Home',
            params: {
              lang: 'zh-CN'
            }
          }
        },
        '首页'
      ),
    key: 'hear-the-wind-sing',
    icon: renderIcon(BookIcon)
  },
  {
    label: "回家",
    key: 'pinball-1973',
    icon: renderIcon(BookIcon),
    disabled: false,
    children: [
      {
        label: () =>
          h(
            RouterLink,
            {
              to: {
                name: 'About',
                params: {
                  lang: 'zh-CN'
                }
              }
            },
            { default: () => '回家' }
          ),
        key: 'rat'
      }
    ]
  },
  {
    label: '寻羊冒险记',
    key: 'a-wild-sheep-chase',
    icon: renderIcon(BookIcon),
    disabled: true
  },
  {
    label: '舞，舞，舞',
    key: 'dance-dance-dance',
    icon: renderIcon(BookIcon),
    children: [
      {
        type: 'group',
        label: '人物',
        key: 'people',
        children: [
          {
            label: '叙事者',
            key: 'narrator',
            icon: renderIcon(PersonIcon)
          },
          {
            label: '羊男',
            key: 'sheep-man',
            icon: renderIcon(PersonIcon)
          }
        ]
      },
      {
        label: '饮品',
        key: 'beverage',
        icon: renderIcon(WineIcon),
        children: [
          {
            label: '威士忌',
            key: 'whisky'
          }
        ]
      },
      {
        label: '食物',
        key: 'food',
        children: [
          {
            label: '三明治',
            key: 'sandwich'
          }
        ]
      },
      {
        label: '过去增多，未来减少',
        key: 'the-past-increases-the-future-recedes'
      }
    ]
  }
]

</script>

<template>

  <n-menu mode="horizontal" :options="menuOptions" responsive />

  <nav>
    <!-- 声明式导航：使用 router-link 组件替代 <a> 标签 -->
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link> |

    <!-- 命名式导航：更易维护，路径变化时无需修改所有链接 -->
    <router-link :to="{ name: 'About' }">About (Named)</router-link>
  </nav>

  <!-- 路由出口：匹配到的路由组件将在此处渲染 -->
  <n-message-provider>
    <router-view />
  </n-message-provider>

  <div class="text">
    Build an Electron app with
    <span class="vue">Vue</span>
    and
    <span class="ts">TypeScript</span>
  </div>
  <p class="tip">Please try pressing <code>F12</code> to open the devTool</p>
  <div class="actions">
    <div class="action">
      <a href="https://electron-vite.org/" target="_blank" rel="noreferrer">Documentation</a>
    </div>
    <div class="action">
      <button @click="ipcHandle">Send IPC</button>
    </div>
  </div>
  <Versions />
</template>
