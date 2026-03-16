<script setup>
import useOrgs from '@/stores/org.pinia.js'
import IconTrash from '@/icons/IconTrash.vue'
import IconEdit from '@/icons/IconEdit.vue'
import useModal from '@/composables/useModal.js'
import { markRaw, reactive, ref } from 'vue'
import OrganizationsFormComponent from '@/pages/dashboard/organizations/components/OrganizationsFormComponent.vue'

const orgStore = useOrgs()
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
    dataIndex: 'name',
    key: 'name',
    title: 'Tashkilot nomi',
    align: 'center',
  },
  {
    dataIndex: 'admin',
    key: 'admin',
    title: 'Tashkilot rahbari',
    align: 'center',
    customRender: ({ record }) => record.admin?.full_name || ' - ',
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
  orgStore.getOrgDetails(id)
  modal.open({
    title: 'Tashkilotni tahrirlash',
    closable: true,
    width: 600,
    component: markRaw(OrganizationsFormComponent),
  })
}

const deleteOrg = (id) => {}
</script>

<template>
  <a-card>
    <a-table
      row-key="id"
      :loading="orgStore.loadingList"
      bordered
      :data-source="orgStore.orgList"
      :columns="columns"
      :scroll="{ x: 'max-content' }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'actions'">
          <a-button class="mr-2" @click="openForm(record.id)">
            <template #icon>
              <icon-edit class="max-[769px]:text-xl" />
            </template>
          </a-button>
          <a-popconfirm
            cancel-text="Yoq"
            ok-text="Ha"
            title="Tashkilotni o'chirishga aminmisiz"
            @confirm="deleteOrg(record.id)"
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
