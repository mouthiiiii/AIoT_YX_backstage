<script setup>
import { ref, watch } from "vue";
import ApexCharts from "vue3-apexcharts";

const props = defineProps({
  renderData: Object,
});

const hotClickTime = ref(null);
const hotBuySeries = ref([
  {
    name: "星期日",
    data: [
      {
        x: "11:00",
        y: 0,
      },
      {
        x: "12:00",
        y: 0,
      },
      {
        x: "13:00",
        y: 0,
      },
      {
        x: "14:00",
        y: 0,
      },
      {
        x: "15:00",
        y: 0,
      },
      {
        x: "16:00",
        y: 0,
      },
      {
        x: "17:00",
        y: 0,
      },
      {
        x: "18:00",
        y: 0,
      },
      {
        x: "19:00",
        y: 0,
      },
      {
        x: "20:00",
        y: 0,
      },
      {
        x: "21:00",
        y: 0,
      },
      {
        x: "22:00",
        y: 0,
      },
    ],
  },
  {
    name: "星期六",
    data: [
      {
        x: "11:00",
        y: 0,
      },
      {
        x: "12:00",
        y: 0,
      },
      {
        x: "13:00",
        y: 0,
      },
      {
        x: "14:00",
        y: 0,
      },
      {
        x: "15:00",
        y: 0,
      },
      {
        x: "16:00",
        y: 0,
      },
      {
        x: "17:00",
        y: 0,
      },
      {
        x: "18:00",
        y: 0,
      },
      {
        x: "19:00",
        y: 0,
      },
      {
        x: "20:00",
        y: 0,
      },
      {
        x: "21:00",
        y: 0,
      },
      {
        x: "22:00",
        y: 0,
      },
    ],
  },
  {
    name: "星期五",
    data: [
      {
        x: "11:00",
        y: 0,
      },
      {
        x: "12:00",
        y: 0,
      },
      {
        x: "13:00",
        y: 0,
      },
      {
        x: "14:00",
        y: 0,
      },
      {
        x: "15:00",
        y: 0,
      },
      {
        x: "16:00",
        y: 0,
      },
      {
        x: "17:00",
        y: 0,
      },
      {
        x: "18:00",
        y: 0,
      },
      {
        x: "19:00",
        y: 0,
      },
      {
        x: "20:00",
        y: 0,
      },
      {
        x: "21:00",
        y: 0,
      },
      {
        x: "22:00",
        y: 0,
      },
    ],
  },
  {
    name: "星期四",
    data: [
      {
        x: "11:00",
        y: 0,
      },
      {
        x: "12:00",
        y: 0,
      },
      {
        x: "13:00",
        y: 0,
      },
      {
        x: "14:00",
        y: 0,
      },
      {
        x: "15:00",
        y: 0,
      },
      {
        x: "16:00",
        y: 0,
      },
      {
        x: "17:00",
        y: 0,
      },
      {
        x: "18:00",
        y: 0,
      },
      {
        x: "19:00",
        y: 0,
      },
      {
        x: "20:00",
        y: 0,
      },
      {
        x: "21:00",
        y: 0,
      },
      {
        x: "22:00",
        y: 0,
      },
    ],
  },
  {
    name: "星期三",
    data: [
      {
        x: "11:00",
        y: 0,
      },
      {
        x: "12:00",
        y: 0,
      },
      {
        x: "13:00",
        y: 0,
      },
      {
        x: "14:00",
        y: 0,
      },
      {
        x: "15:00",
        y: 0,
      },
      {
        x: "16:00",
        y: 0,
      },
      {
        x: "17:00",
        y: 0,
      },
      {
        x: "18:00",
        y: 0,
      },
      {
        x: "19:00",
        y: 0,
      },
      {
        x: "20:00",
        y: 0,
      },
      {
        x: "21:00",
        y: 0,
      },
      {
        x: "22:00",
        y: 0,
      },
    ],
  },
  {
    name: "星期二",
    data: [
      {
        x: "11:00",
        y: 0,
      },
      {
        x: "12:00",
        y: 0,
      },
      {
        x: "13:00",
        y: 0,
      },
      {
        x: "14:00",
        y: 0,
      },
      {
        x: "15:00",
        y: 0,
      },
      {
        x: "16:00",
        y: 0,
      },
      {
        x: "17:00",
        y: 0,
      },
      {
        x: "18:00",
        y: 0,
      },
      {
        x: "19:00",
        y: 0,
      },
      {
        x: "20:00",
        y: 0,
      },
      {
        x: "21:00",
        y: 0,
      },
      {
        x: "22:00",
        y: 0,
      },
    ],
  },
  {
    name: "星期一",
    data: [
      {
        x: "11:00",
        y: 0,
      },
      {
        x: "12:00",
        y: 0,
      },
      {
        x: "13:00",
        y: 0,
      },
      {
        x: "14:00",
        y: 0,
      },
      {
        x: "15:00",
        y: 0,
      },
      {
        x: "16:00",
        y: 0,
      },
      {
        x: "17:00",
        y: 0,
      },
      {
        x: "18:00",
        y: 0,
      },
      {
        x: "19:00",
        y: 0,
      },
      {
        x: "20:00",
        y: 0,
      },
      {
        x: "21:00",
        y: 0,
      },
      {
        x: "22:00",
        y: 0,
      },
    ],
  },
]);
const hotBuyOptions = ref({
  chart: {
    height: 350,
    type: "heatmap",
    toolbar: {
      show: false,
    },
    offsetY: -15,
  },
  dataLabels: {
    enabled: false,
  },
  legend: {
    show: true, // 啟用圖例
    position: "top",
    horizontalAlign: "left",
    fontSize: "14px",
    offsetX: 22,
    offsetY: 10,
    markers: {
      width: 0,
      height: 0,
      strokeWidth: 0,
    },
    itemMargin: {
      //單一圖例的編距
      horizontal: 0,
      vertical: 0,
    },

    formatter: function (seriesName, opts) {
      // console.log("seriesName", seriesName);
      // console.log("opts", opts);
      const colorBar = ["#CCE0E3", "#A1C4C8", "#6EA9AF", "#4F8383", "#265655"];
      const barTotalWidth = opts.w.globals.svgWidth - 70;
      return (
        `<div class='heatMapBar' style='background-color:${
          colorBar[opts.seriesIndex]
        };color:transparent;margin:0px;height:15px; width:${
          barTotalWidth / 5
        }px'>` + "</div>"
      );
    },
  },
  colors: ["#79B4BA"],
  xaxis: {
    type: "category",
    categories: [],
    labels: {
      style: {
        colors: ["#8A8A8A"],
        fontSize: "12px",
      },
    },
  },
  yaxis: {
    labels: {
      offsetX: -15,
      offsetY: 0,
      style: {
        colors: ["#8A8A8A"],
        fontSize: "12px",
      },
    },
  },
  grid: {
    padding: {
      //整個網格的偏移
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    },
  },
  tooltip: {
    y: {
      formatter: function (y) {
        return y?.toLocaleString();
      },
    },
    custom: function ({ series, seriesIndex, dataPointIndex, w }) {
      //   console.log("圖表的資料", w);
      return (
        "<ul style='min-width:150px;font-size:12px; font-family:sans-serif; color:#8A8A8A'>" +
        "<li style='background-color:#ECEFF1; padding:5px; border-bottom:1px solid #c4c4c4'; color:#8A8A8A;>" +
        w.globals.seriesNames[seriesIndex] +
        " " +
        w.globals.labels[dataPointIndex] +
        "</li>" +
        "<li style='margin:10px; margin-top:14px;line-height:12px '>" +
        "<div style='display:flex; line-height:12px' >" +
        "<div style='width: 9px; height: 9px; border-radius: 9px; background-color:#71AFB6; line-height:12px;'></div>" +
        "<div style='margin-left: 8px; color: #8A8A8A; font-size: 12px;'>" +
        "</div>" +
        "<span style='color: #8A8A8A; font-size: 12px;'>點擊次數：" +
        w.globals.series[seriesIndex][dataPointIndex]?.toLocaleString() +
        " (次)" +
        "</span>" +
        "</div>" +
        "</li>" +
        "</ul>"
      );
    },
  },
  noData: {
    text: "此時間範圍無資料",
    align: "center",
    verticalAlign: "top",
    offsetX: 0,
    offsetY: 100,
    style: {
      color: "#c4c4c4",
      fontSize: "14px",
      fontFamily: "Noto Sans TC",
      fontWeight: 400,
    },
  },
});

function updateChart(maxCount) {
  if (hotClickTime.value != null) {
    const maxData = maxCount;
    hotClickTime.value.updateOptions({
      //更新色塊區間

      plotOptions: {
        heatmap: {
          radius: 0,
          enableShades: true, //啟用顏色漸變
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: 0,
                to: maxData / 5,
                color: "#CCE0E3",
              },
              {
                from: maxData / 5,
                to: (maxData / 5) * 2,
                color: "#A1C4C8",
              },
              {
                from: (maxData / 5) * 2,
                to: (maxData / 5) * 3,
                color: "#6EA9AF",
              },
              {
                from: (maxData / 5) * 3,
                to: (maxData / 5) * 4,
                color: "#4F8383",
              },
              {
                from: (maxData / 5) * 4,
                to: (maxData / 5) * 5,
                color: "#265655",
              },
            ],
          },
        },
      },
    });
  }
}

function refreshData() {
  hotBuySeries.value.forEach(event => {
    event.data.forEach(data => {
      data.y = 0
    })
  })
}

watch(props, (newValue) => {
  refreshData()
  updateChart(Math.max(...newValue.renderData.count));
  newValue.renderData.weekday.forEach((e, index) => {
    const hourIndex = newValue.renderData.hour[index].split(":")[0]-11;
    hotBuySeries.value[7-e].data[hourIndex].y = newValue.renderData.count[index]
  });
  console.log(newValue.renderData)
});


</script>
<template>
  <div class="dash-board">
    <div class="dash-board-title">熱門點擊時間點</div>
    <ApexCharts
      ref="hotClickTime"
      type="heatmap"
      height="330"
      :options="hotBuyOptions"
      :series="hotBuySeries"
    />
  </div>
</template>

<style scoped></style>
