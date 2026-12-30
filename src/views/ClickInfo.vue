<script setup>
import { ref, onMounted, watch } from "vue";
import Top10ClickCount from "../components/ClickInfo/Top10ClickCount.vue";
import Top10WordCloud from "../components/ClickInfo/Top10WordCloud.vue";
import HotClickTime from "../components/ClickInfo/HotClickTime.vue";
import DateSelect from "../components/DateSelect.vue";

import { postTop10LabelData, postTop10Brands, postTimeHeatMap } from "../api/apiClickInfo";

const tabType = ref('首頁')
const filterDate = ref({
  start: '',
  end: '',
})

const propsTop10LabelData = ref({
  labels: [],
  counts: [],
})
const propsTop10Brands = ref({
  labels: [],
  counts: [],
})
const propsTimeHeatmap = ref({
  weekday: [],
  hour: [],
  count: []
})

async function apiPostTop10LabelData () {
  try {
    const response = await postTop10LabelData({
      first_date: filterDate.value.start,
      last_date: filterDate.value.end,
      tab: tabType.value
    })
    propsTop10LabelData.value = response.data.Data
  } catch (error) {
    console.error(error)
  }
}

async function apiPostTop10Brands () {
  try {
    const response = await postTop10Brands({
      first_date: filterDate.value.start,
      last_date: filterDate.value.end
    })
    propsTop10Brands.value = response.data.Data
  } catch (error) {
    console.error(error)
  }
}

async function apiPostTimeHeatMap () {
  try {
    const response = await postTimeHeatMap({
      first_date: filterDate.value.start,
      last_date: filterDate.value.end
    })
    propsTimeHeatmap.value = response.data.Data
  } catch (error) {
    console.error(error)
  }
}

function emitGetTab (e) {
  tabType.value = e
  apiPostTop10LabelData()
}

function emitChangeTimeRange(startDate, endDate) {
  if(startDate.value) {
    filterDate.value.start = startDate.value
    filterDate.value.end = endDate.value
  } else {
    filterDate.value.start = startDate
    filterDate.value.end = endDate
    
  }
  apiPostTop10LabelData()
  apiPostTop10Brands()
  apiPostTimeHeatMap()
}

</script>
<template>
  <ul class="container gap-[25px]">
    <li class="path-title flex justify-between">
      <div>機台點擊資料</div>
      <DateSelect @changeTimeRange="emitChangeTimeRange" />
    </li>

    <li class="flex gap-[25px] w-full h-[479px] min-h-[479px]">
      <Top10ClickCount class="flex-[2]" :renderData="propsTop10LabelData" @getTab="emitGetTab" />
      <Top10WordCloud class="flex-1" :renderData="propsTop10Brands" />
    </li>
    <HotClickTime
      :renderData="propsTimeHeatmap"
      class="h-[385px]"
    />
  </ul>
</template>

<style scoped>
.arrow-icon {
  width: 10px;
  margin-right: 8px;
}
</style>
