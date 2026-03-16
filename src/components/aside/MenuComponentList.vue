<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import navigations from '@/router/navigations.js'

const openKeys = ref([])
const route = useRoute()
const router = useRouter()
const user = ref(JSON.parse(localStorage.getItem('user')))

const selectedKeys = computed(() => {
  let ph = route.path.replace('dashboard', '')
  ph = ph.split('/').filter((v) => v.trim().length > 0)
  return ph.length ? [ph[0]] : []
})

const onHandleClick = ({ key }) => {
  router.push({ path: `/dashboard/${key}` })
}

const menuList = computed(() => {
  return navigations.filter((item) => item.meta.authorize.includes(user.value?.role))
})
</script>

<template>
  <div class="flex flex-col justify-between select-none">
    <a-menu
      v-model:openKeys="openKeys"
      v-model:selectedKeys="selectedKeys"
      @click="onHandleClick"
      mode="inline"
    >
      <template v-for="item in menuList" :key="item.path">
        <a-menu-item>
          <template v-if="item.icon" #icon>
            <span>
              <component :is="item.icon" />
            </span>
          </template>
          {{ item.title }}
        </a-menu-item>
      </template>
    </a-menu>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/styles/variable';

.ant-menu {
  border-inline-end: none !important;
  background-color: transparent;
}

p {
  margin: 0;
  color: variable.$muted;
}
</style>
