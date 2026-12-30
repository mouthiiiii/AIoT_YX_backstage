<script setup>
import { ref, onMounted, watch, computed } from "vue";
import ApexCharts from "vue3-apexcharts";
import Select from "../Select.vue";
import chartOptions from "../../charts/barScrollOptions.js";
import chartXAxisOptions from "../../charts/barScrollXAxis.js";

const props = defineProps({
  renderData: Object,
});

const emit = defineEmits(["getTab"])

const dropdown = ref([
  "首頁",
  "輪播Banner",
  "最新消息",
  "樓層導覽",
  "品牌導覽",
]);

const chartSeries = ref([
  {
    name: "點擊次數",
    data: [],
  },
]);
const optionParams = ref({
  xTitle: "點擊次數",
  xCategory: [],
  dataLength: 0,
});

function getSelectValue(e) {
  emit("getTab", e)
}

watch(props, (newValue) => {
  console.log(newValue.renderData)
  optionParams.value.xCategory = newValue.renderData.labels;
  optionParams.value.dataLength = newValue.renderData.labels.length
  chartSeries.value = [
    {
      name: "點擊次數",
      data: newValue.renderData.counts,
    },
  ];
  chartSeries.value.plotOption({
    barHeight: 8
  })
});
</script>
<template>
  <ul class="dash-board">
    <li class="flex gap-[24px] items-center">
      <div class="dash-board-title">TOP10點擊計數</div>
      <Select
        class="w-[250px]"
        :list="dropdown"
        :dropArrowColor="'#71AFB6'"
        :optionWidth="'250px'"
        @getSelectValue="getSelectValue"
      />
    </li>
    <li class="chart-data-container">
      <ApexCharts
        ref="top10ClickChart"
        type="bar"
        height="520"
        class="chart-data"
        :options="chartOptions(optionParams)"
        :series="chartSeries"
      />
    </li>
    <li class="chart-x-axis-container">
      <ApexCharts
        ref="top10ClickChart"
        type="bar"
        height="auto"
        class="chart-x-axis"
        :options="chartXAxisOptions(optionParams)"
        :series="chartSeries"
      />
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.chart-data-container {
  height: 312px;
  width: 100%;
  overflow-y: auto;
  overflow-x: clip;
  position: relative;
  margin-top: 25px;
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    margin-top: 10px;
    margin-bottom: 10px;
  }
}
.chart-data {
  position: absolute;
  width: 100%;
  top: 0;
}
.chart-x-axis-container {
  position: relative;
  overflow-x: clip;
  overflow-y: hidden;
  height: 50px;
}
.chart-x-axis {
  position: absolute;
  bottom: -28px;
  width: 100%;
}
</style>
