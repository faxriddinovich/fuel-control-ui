<script setup>
import IconUserOutline from '@/components/icons/outline/IconUserOutline.vue'
import useModal from '@/composables/useModal.js'
import { markRaw } from 'vue'
import IconLogOut from '@/components/icons/solid/IconLogOut.vue'
import ConfirmLogout from '@/components/header/ConfirmLogout.vue'
import useAuth from '@/stores/auth.pinia.js'

const modal = useModal()
const auth = useAuth()

const handleMenuClick = ({ key }) => {
  if (key === 'logout') {
    modal.open({
      title: "Tizimdan chiqish",
      closable: true,
      width: 400,
      component: markRaw(ConfirmLogout),
    })
  }
}
</script>

<template>
  <a-row align="middle" class="header-row">
    <a-col :xs="8" :sm="12" :md="12" :xl="18" class="pl-3">
      <h3 class="scheme-light text-2xl">Raqamli yo'l varaqasi</h3>
    </a-col>
    <a-col :xs="16" :sm="12" :md="12" :xl="6" align="end">
      <div class="flex w-full items-center justify-end">
        <h4>{{ auth.user?.username }}</h4>
        <a-dropdown placement="bottomLeft">
          <a-button type="text" size="large" class="icon-button">
            <template #icon>
              <icon-user-outline />
            </template>
          </a-button>
          <template #overlay>
            <a-menu @click="handleMenuClick">
              <a-menu-item key="logout">
                <div class="menu-item-wrapper">
                  <div class="menu-item-icon">
                    <icon-log-out />
                  </div>
                  <div class="menu-item-title">Tizimdan chiqish</div>
                </div>
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </a-col>
  </a-row>
</template>

<style scoped>
@use '@/assets/styles/variable' as *;
.icon-button svg {
  color: #fff;
}

.header-row {
  color: #fff;
}

.menu-item-wrapper {
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  width: 100%;
  min-width: 280px;

  &:hover {
    .menu-item-icon svg,
    .menu-item-title {
      color: $primary;
    }
  }

  .menu-item-icon svg {
    width: 24px;
    height: 24px;
    color: $muted;
    transition: color 0.3s;
  }

  .menu-item-title {
    font-size: 16px;
    padding: 0.5rem 1rem;
    font-weight: 500;
    color: #264079;
    transition: color 0.3s;
  }
}

.ant-btn[active='true'] {
  background-color: #edeff2;
}
</style>
