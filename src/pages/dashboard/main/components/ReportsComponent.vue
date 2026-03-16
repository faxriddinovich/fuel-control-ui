<script setup>
import { useCore } from '@/stores/core.pinia.js'
import DriversChart from '@/pages/dashboard/main/components/DriversChart.vue'

const core = useCore()
</script>

<template>
  <a-row :gutter="24" class="my-3">
    <a-col :xs="12" :sm="12" :md="8" :lg="6" :xl="6">
      <a-card :bordered="false">
        <h5>Umumiy xodimlar soni:</h5>
        <b>{{ core.reports.total_employees }}</b>
      </a-card>
    </a-col>
    <a-col :xs="12" :sm="12" :md="8" :lg="6" :xl="6">
      <a-card :bordered="false">
        <h5>Umumiy mashinalar soni:</h5>
        <b>{{ core.reports.total_cars }}</b>
      </a-card>
    </a-col>
    <a-col :xs="12" :sm="12" :md="8" :lg="6" :xl="6">
      <a-card :bordered="false">
        <h5>Kunlik o'rtacha safarlar soni:</h5>
        <b>{{ core.reports.avg_daily_trips }}</b>
      </a-card>
    </a-col>
    <a-col :xs="12" :sm="12" :md="8" :lg="6" :xl="6">
      <a-card :bordered="false">
        <h5>Kunlik o'rtacha yonilg'i sarfi:</h5>
        <b>{{ core.reports.avg_daily_fuel }}</b>
      </a-card>
    </a-col>
  </a-row>
  <a-row :gutter="24" class="my-3">
    <a-col :span="24">
      <DriversChart v-if="!core.loadingReport"/>
    </a-col>
  </a-row>
</template>

<style scoped></style>
