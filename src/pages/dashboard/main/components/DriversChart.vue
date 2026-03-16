<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  LegendComponent,
  TitleComponent,
} from 'echarts/components'
import VChart from 'vue-echarts'
import { useCore } from '@/stores/core.pinia.js'

use([CanvasRenderer, BarChart, GridComponent, TooltipComponent, LegendComponent, TitleComponent])

const core = useCore()

const option = computed(() => {
  const chartData = core.reports.drivers_chart || []
  const dates = chartData.map((item) => {
    const [y, m, d] = item.date.split('-')
    return `${d}.${m}.${y}`
  })

  const allUniqueDrivers = [
    ...new Set(chartData.flatMap((day) => day.drivers.map((d) => d.driver))),
  ]

  const series = allUniqueDrivers.map((driverName) => {
    return {
      name: driverName,
      type: 'bar',
      stack: false, // Change to 'total' if you want them on top of each other
      emphasis: { focus: 'series' },
      // Map across every date to find this specific driver's fuel
      data: chartData.map((day) => {
        const driverData = day.drivers.find((d) => d.driver === driverName)
        return {
          value: driverData ? driverData.fuel : 0,
          driverName: driverName, // Keep this for your custom tooltip
        }
      }),
    }
  })

  return {
    color: ['#1890ff', '#52c41a', '#722ed1', '#13c2c2', '#f5222d'],
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params) => {
        let res = `<div style="font-weight:bold">${params[0].name}</div>`
        params.forEach((item) => {
          if (item.value > 0) {
            res += `<div style="display:flex; justify-content:space-between; gap:20px">
                      <span>${item.marker} ${item.seriesName}:</span>
                      <span style="font-weight:bold">${item.value} L</span>
                    </div>`
          }
        })
        return res
      },
    },
    legend: {
      show: true,
      bottom: 0,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      containLabel: true,
    },
    xAxis: [
      {
        type: 'category',
        data: dates,
        axisTick: { alignWithLabel: true },
      },
    ],
    yAxis: [
      {
        type: 'value',
        name: 'Fuel (L)',
      },
    ],
    series: series,
  }
})
</script>

<template>
  <div class="chart-wrapper">
    <v-chart class="chart" :option="option" autoresize />
  </div>
</template>

<style scoped>
.chart-wrapper {
  height: 400px;
  width: 100%;
  background: #fff;
  padding: 16px;
  border-radius: 8px;
}
.chart {
  height: 100%;
}
</style>
