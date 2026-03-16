<script setup>
import IconTrash from '@/icons/IconTrash.vue'
import IconEdit from '@/icons/IconEdit.vue'
import useUsers from '@/stores/users.pinia.js'
import { markRaw, reactive, ref } from 'vue'
import GetUserRole from '@/pages/dashboard/users/components/GetUserRole.vue'
import useModal from '@/composables/useModal.js'
import UsersFormComponent from '@/pages/dashboard/users/components/UsersFormComponent.vue'

const usersStore = useUsers()

const modal = useModal()
const screenWidth = ref(window.innerWidth)
const columns = reactive([
  {
    dataIndex: 'index',
    key: 'index',
    title: 'Num',
    width: 75,
    align: 'center',
    customRender: ({ index }) => index + 1,
    fixed: screenWidth.value > 1000 ? 'left' : undefined,
  },
  {
    dataIndex: 'full_name',
    key: 'full_name',
    title: 'FISH',
  },
  {
    dataIndex: 'username',
    key: 'username',
    title: 'Username',
  },
  {
    dataIndex: 'role',
    key: 'role',
    align: 'center',
    title: 'Rol',
  },
  {
    dataIndex: 'actions',
    key: 'actions',
    title: 'Harakatlar',
    align: 'center',
    fixed: screenWidth.value > 1000 ? 'right' : undefined,
  },
])

const openForm = (id) => {
  usersStore.getUserById(id)
  modal.open({
    title: 'Foydalanuvchini tahrirlash',
    closable: true,
    width: 600,
    component: markRaw(UsersFormComponent),
  })
}

const deleteUser = (id) => {
  usersStore.deleteUser(id)
}
</script>

<template>
  <a-card>
    <a-table
      row-key="id"
      :loading="usersStore.loadingList"
      bordered
      :data-source="usersStore.users"
      :columns="columns"
      :scroll="{ x: 'max-content' }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'role'">
          <get-user-role :role="record?.role" />
        </template>
        <template v-if="column.key === 'actions'">
          <a-button class="mr-2" @click="openForm(record.id)">
            <template #icon>
              <icon-edit class="max-[769px]:text-xl" />
            </template>
          </a-button>
          <a-popconfirm
            cancel-text="Yoq"
            ok-text="Ha"
            title="Foydalanuvchini o'chirishga aminmisiz"
            @confirm="deleteUser(record.id)"
          >
            <a-button danger>
              <template #icon>
                <icon-trash class="max-[769px]:text-xl" />
              </template>
            </a-button>
          </a-popconfirm>
        </template>
      </template>
    </a-table>
  </a-card>
</template>

<style lang="scss" scoped></style>
