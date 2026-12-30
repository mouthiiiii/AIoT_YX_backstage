<template>
  <ul class="dash-board h-[309px]">
    <li class="dash-board-title text-left">各年齡層訪客數</li>
    <li class="wrapper-chart">
      <img :src="maleIcon" alt="maleIcon" class="" />
      <div class="flex-1">
        <ApexCharts
          type="bar"
          :options="sexualBarOptions(params)"
          :series="series"
          width="100%"
          height="250"
        />
      </div>

      <img :src="femaleIcon" alt="femaleIcon" class="" />
    </li>
  </ul>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import ApexCharts from "vue3-apexcharts";
import sexualBarOptions from "../../charts/sexualBarOptions";

//picture
import maleIcon from "../../assets/imageData/genderMale.svg";
import femaleIcon from "../../assets/imageData/genderFemale.svg";

const props = defineProps({
  renderData: Array,
});
const series = ref([
  {
    name: "男生",
    data: [],
  },
  {
    name: "女生",
    data: [],
  },
]);
const params = ref({
  xTitle: "人數",
  unit: "人",
  xCategories: ["50歲以上", "40歲~49歲", "30歲~39歲", "29歲以下"],
});

/**
 * 變更圖表資料
 */

function setChartData(data) {
  for (let i = 0; i < data.length / 2; i++) {
    series.value[0].data = [-data[i], ...series.value[0].data]
  }
  for (let i = data.length / 2; i < data.length; i++) {
    series.value[1].data = [data[i], ...series.value[1].data]
  }
}

function refreshData() {
  series.value = [
    {
      name: "男生",
      data: [],
    },
    {
      name: "女生",
      data: [],
    },
  ];
}

onMounted(() => {});

watch(props, (newValue) => {
  console.log(newValue.renderData);
  refreshData();
  setChartData(newValue.renderData);
});
</script>

<style scoped lang="scss">
.wrapper-chart {
  display: flex;
  justify-content: space-between;
  align-items: center;
  column-gap: 34px;
  img {
    width: 146px;
    height: 164px;
  }
}
/* 修改apexchart.js設定 start */
//修改tooltip文字對齊
:deep(.apexcharts-tooltip-title) {
  text-align: left;
}
//修改tooltip文字顏色
:deep(.apexcharts-tooltip) {
  color: #8a8a8a;
}
/* 修改apexchart.js設定 end */
</style>
