<script setup>
import { ref, onMounted, watch } from "vue";
import ApexCharts from "vue3-apexcharts";

const props = defineProps({
  renderData: Object,
});

const buttonList = ref(["次數", "平均停留時間"]);
const currentButton = ref(buttonList.value[0]);

const dailyDeviceStayChart = ref(null);

const chartData = ref({
  labels: [],
});

const chart = ref(null);
const series = ref([
  {
    name: "全部",
    data: [],
  },
  {
    name: "單人男性",
    data: [],
  },
  {
    name: "單人女性",
    data: [],
  },
  {
    name: "朋友",
    data: [],
  },
  {
    name: "情侶",
    data: [],
  },
  {
    name: "家人",
    data: [],
  },
]);
const options = ref({
  chart: {
    type: "line",
    toolbar: {
      show: false,
    },
  },
  colors: ["#ABABAB", "#63A7C8", "#FFA09D", "#FC9F66", "#F9C357", "#D197CC"],
  stroke: {
    curve: "straight", //'straight', 'smooth', 'monotoneCubic', 'stepline'
    width: 2, //線條粗細
  },
  xaxis: {
    // categories: ['a', 'bb', 'ccc'],
    // type: "category",
  },
  yaxis: {
    title: {
      text: "次數",
    },
  },
  // labels: ["2022/06/01", "2022/06/15", "2022/06/31"],
  legend: {
    itemMargin: {
      horizontal: 10, //圖標之間的距離
      vertical: 0,
    },
    markers: {
      //x軸標籤的圖標
      width: 20,
      height: 20,
      radius: 5,
      offsetX: -2.5,
    },
  },

  tooltip: {
    show: true,
    x: {
      show: true,
    },
    y: {
      formatter: function (value, { series, seriesIndex, dataPointIndex, w }) {
        if (currentButton.value === "次數") {
          return value?.toLocaleString() + "(次)";
        } else {
          return value?.toFixed(2)?.toLocaleString() + "(秒)";
        }
      },
    },
  },
  noData: {
    text: "此時間範圍無資料",
    align: "center",
    verticalAlign: "middle",
    offsetX: 16,
    offsetY: -25,
    style: {
      color: "#8A8A8A",
      fontSize: "14px",
    },
  },
});

function clickToggleData(e) {
  currentButton.value = e;
  const unitY = currentButton.value === "次數" ? "次數" : "秒數"
  dailyDeviceStayChart.value.updateOptions({
    yaxis: {
      title: {
        text: unitY
      },
      labels: {
        formatter: function (value) {
          return Math.floor(value);
        }
      },
    }
  })

  let all = [],
    singleMale = [],
    singleFemale = [],
    friends = [],
    couple = [],
    family = [];
  Object.keys(props.renderData).forEach((e) => {
    if (currentButton.value === "次數") {
      all.push(props.renderData[e].全部.人數);
      singleMale.push(props.renderData[e].男.人數);
      singleFemale.push(props.renderData[e].女.人數);
      friends.push(props.renderData[e].朋友.人數);
      couple.push(props.renderData[e].情侶.人數);
      family.push(props.renderData[e].家人.人數);
    } else {
      all.push(props.renderData[e].全部.停留時間);
      singleMale.push(props.renderData[e].男.停留時間);
      singleFemale.push(props.renderData[e].女.停留時間);
      friends.push(props.renderData[e].朋友.停留時間);
      couple.push(props.renderData[e].情侶.停留時間);
      family.push(props.renderData[e].家人.停留時間);
    }
  });
  series.value[0].data = all;
  series.value[1].data = singleMale;
  series.value[2].data = singleFemale;
  series.value[3].data = friends;
  series.value[4].data = couple;
}

onMounted(() => {});

watch(props, (newValue) => {
  // chartData.value.labels = Object.keys(newValue.renderData)
  // options.value.xaxis.categories = Object.keys(newValue.renderData)
  const unitY = currentButton.value === "次數" ? "次數" : "秒數"
  options.value.xaxis = {
    categories: Object.keys(newValue.renderData),
  };
  let all = [],
    singleMale = [],
    singleFemale = [],
    friends = [],
    couple = [],
    family = [];
  Object.keys(newValue.renderData).forEach((e) => {
    const type = currentButton.value === "次數" ? "人數" : "停留時間";
    all.push(newValue.renderData[e].全部[type]);
    singleMale.push(newValue.renderData[e].男[type]);
    singleFemale.push(newValue.renderData[e].女[type]);
    friends.push(newValue.renderData[e].朋友[type]);
    couple.push(newValue.renderData[e].情侶[type]);
    family.push(newValue.renderData[e].家人[type]);
  });
  series.value[0].data = all;
  series.value[1].data = singleMale;
  series.value[2].data = singleFemale;
  series.value[3].data = friends;
  series.value[4].data = couple;
  series.value[5].data = family;

  dailyDeviceStayChart.value.updateOptions({
    xaxis: {
      categories: Object.keys(newValue.renderData)
    },
    yaxis: {
      labels: {
        formatter: function (value) {
          return Math.floor(value);
        }
      },
      title: {
        text: unitY
      }
    }
  })

  // for(const key in newValue.renderData) {
  //   console.log(key)
  // }
  // dailyDeviceStayChart.value.updateOptions({
  //   labels: chartData.value.labels
  // })
  // dailyDeviceStayChart.value.updateSeries([
  //   {
  //     name: "全部",
  //     data: [10, 41, 35]
  //   },
  //   {
  //     name: "單人男性",
  //     data: [10, 41, 35]
  //   },
  //   {
  //     name: "單人女性",
  //     data: [10, 41, 35]
  //   },
  //   {
  //     name: "朋友",
  //     data: [10, 41, 35]
  //   },
  //   {
  //     name: "情侶",
  //     data: [10, 41, 35]
  //   },
  //   {
  //     name: "家人",
  //     data: [10, 41, 35]
  //   },
  // ])
});
</script>
<template>
  <div class="dash-board h-[326px]">
    <div class="flex justify-between">
      <div class="dash-board-title">每日各群體訪問次數/停留</div>
      <div class="wrapper-button">
        <button
          v-for="btn in buttonList"
          :key="btn"
          class="btn"
          :class="currentButton === btn ? 'btn-active' : ''"
          @click="clickToggleData(btn)"
        >
          {{ btn }}
        </button>
      </div>
    </div>
    <ApexCharts
      ref="dailyDeviceStayChart"
      type="line"
      height="250"
      :options="options"
      :series="series"
    />
  </div>
</template>
