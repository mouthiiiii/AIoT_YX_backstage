<script setup>
import { ref, onMounted, watch } from "vue";
import ApexCharts from "vue3-apexcharts";
import donutChartOptions from "../../charts/donutChartOptions.js";

//picture
import maleIcon from "../../assets/imageData/male.png";
import femaleIcon from "../../assets/imageData/female.png";
import friendIcon from "../../assets/imageData/friends.png";
import coupleIcon from "../../assets/imageData/couple.png";
import familyIcon from "../../assets/imageData/family.png";

const props = defineProps({
  renderData: Array,
  
});
const chartSeries = ref([]);
const dataList = ref([
  {
    title: "單人男性",
    data: 0,
    img: maleIcon,
    color: "#63A7C8",
    bgColor: "#B1D3E4",
  },
  {
    title: "單人女性",
    data: 0,
    img: femaleIcon,
    color: "#FFA09D",
    bgColor: "#FFD0CE",
  },
  {
    title: "朋友",
    data: 0,
    img: friendIcon,
    color: "#FC9F66",
    bgColor: "#FECFB3",
  },
  {
    title: "情侶",
    data: 0,
    img: coupleIcon,
    color: "#F9C357",
    bgColor: "#FCE1AB",
  },
  {
    title: "家人",
    data: 0,
    img: familyIcon,
    color: "#D197CC",
    bgColor: "#E8CBE6",
  },
]);
const params = ref({
  colorList: [],
  labels: [],
  unit: "%",
});


onMounted(() => {
  dataList.value.forEach((data, index) => {
    params.value.colorList[index] = data.color;
    params.value.labels[index] = data.title;
    chartSeries.value[index] = data.data;
  })

});

watch(props, (newValue) => {
  console.log(newValue.renderData)
  newValue.renderData.forEach((e, index) => {
    dataList.value[index].data = e
    chartSeries.value[index] = parseFloat(e)
  })
})
</script>
<template>
  <ul class="dash-board h-[286px] gap-[25px]">
    <li class="dash-board-title text-left">訪客屬性占比</li>
    <li class="flex gap-[50px]">
      <div class="w-[16%]">
        <ApexCharts
          type="donut"
          width="100%"
          height="230"
          :options="donutChartOptions(params)"
          :series="chartSeries"
        />
      </div>

      <div class="wrapper-info text-gray">
        <div v-for="data in dataList" :key="data" class="info">
          <img
            :src="data?.img"
            :alt="data?.title"
            :style="`background: linear-gradient(to top, ${data?.color} ${data?.data}%, ${data?.bgColor} 1%)`"
          />
          <div class="title text-center"> {{ data?.title }}</div>
          <div class="text-center" :style="`color:${data?.color}`"> {{ data?.data }} %</div>
        </div>
      </div>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.dash-board {
  padding-right: 28px;
}
.wrapper-info {
  flex-grow: 1;
  display: flex;
  justify-content: space-between;
  column-gap: 10%;
  .info {
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex-grow: 1;
    position: relative;
    img {
      width: fit-content;
      margin-right: auto;
      margin-left: auto;
      height: 122px;
      z-index: 10;
    }
  }
  .title {
    margin-top: 10px;
    margin-bottom: 15px;
  }
}
</style>
