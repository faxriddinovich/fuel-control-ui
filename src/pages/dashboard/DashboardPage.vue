<script setup>
import RoleController from '@/pages/dashboard/components/RoleController.vue'
import MenuComponent from '@/components/aside/MenuComponent.vue'
import HeaderComponent from '@/components/header/HeaderComponent.vue'
import useAuth from '@/stores/auth.pinia.js'
import AppModalComponent from '@/components/AppModalComponent.vue'

const authStore = useAuth()
</script>

<template>
  <RoleController>
    <a-layout>
      <a-layout-header class="p-2 header">
        <header-component />
      </a-layout-header>
      <a-layout>
        <a-layout-sider theme="light" width="300" class="fixed-sider">
          <div class="menu-wrapper pr-2">
            <menu-component />
          </div>
        </a-layout-sider>
        <a-layout-content>
          <a-skeleton active :loading="authStore.loadingMe || authStore.loading">
            <router-view />
          </a-skeleton>
        </a-layout-content>
      </a-layout>
      <AppModalComponent />
    </a-layout>
  </RoleController>
</template>

<style scoped lang="scss">
@use '@/assets/styles/variable.scss';

.header {
  background-color: #142241;
}
.fixed-sider {
  border-right: 1px solid #0a18331a;
}
.fixed-sider:deep(.ant-layout-sider-children) {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.menu-wrapper {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}

.menu-wrapper::-webkit-scrollbar {
  width: 6px;
}

.ant-layout-sider {
  height: calc(100vh - 70px - 0.5rem);
  padding: 1rem;
  background-color: transparent;
  @media (max-width: 1024px) {
    padding: 1.5rem 1rem;
  }
  @media (max-width: 768px) {
    display: none;
  }
}

.ant-layout-content {
  height: calc(100vh - 70px - 1.5rem);
  padding: 1rem;
  padding-block: 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  overflow: auto;
  @media (max-width: 1024px) {
    padding-right: 1rem;
  }
  @media (max-width: 768px) {
    padding: 1rem;
  }
}

.ant-layout-header {
  padding-block: 0.25rem;
  padding-inline: 2rem;
  line-height: inherit;
  height: 70px;
  @media (max-width: 425px) {
    padding-inline: 1rem;
  }
}
</style>
