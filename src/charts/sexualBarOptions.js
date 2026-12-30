/**
 * 性別年齡金字塔
 */
function sexualBarOption(param) {
  if (!param) {
    return {
      chart: {
        type: "bar",
      },
      labels: [],
      noData: {
        text: "此時間範圍無資料",
        align: "center",
        verticalAlign: "middle",
        offsetX: 0,
        offsetY: -15,
        style: {
          color: "#8A8A8A",
          fontSize: "14px",
        },
      },
    };
  }

  const {
    colorList, //圓餅圖顏色組
    labels, //x軸標籤名稱
    legend, //Object。x軸標籤位置
    xTitle, //String。x軸標題名稱
    xCategories, //Array。
    yTitle, //String。y軸標題名稱
    unit, //hover時顯示的單位
    tooltip, //Object。tooltip設定
    responsive, //Array。RWD設定
  } = param;
  return {
    chart: {
      type: "bar",
      stacked: true, //長條圖數據可堆疊
      toolbar: {
        show: false,
        tool: {
          download: false, //下載功能
        },
      },
    },
    labels: labels || [],
    colors: colorList || ["#63A7C8", "#FFA09D"],
    legend: legend || {
      show: false,
      position: "bottom",
    },
    plotOptions: {
      bar: {
        borderRadius: 0,
        borderRadiusApplication: "end", // 'around', 'end'
        borderRadiusWhenStacked: "all", // 'all', 'last'
        horizontal: true,
        barHeight: "80%",
        dataLabels: {
          position: "center", //dataLabels從水平長條圖的哪個位置顯示。 top、bottom、center
        },
      },
    },
    dataLabels: {
      enabled: false,
      textAnchor: "middle",
      offsetX: 0,
      offsetY: 0,
      style: {
        fontSize: "12px",
        fontWeight: "400",
        colors: ["#575757"],
      },
      formatter: function (val, { seriesIndex, dataPointIndex, w }) {
        // console.log("所有圖表的資料", w.globals);
        const label = w?.globals?.labels[dataPointIndex] || "";
        return label;
      },
    },
    /* x軸刻線設定 */
    xaxis: {
      show: true,
      type: "category", //category、datetime、numeric 【刻線資料的種類 】
      categories: xCategories || [
        "50歲以上", "40歲~49歲", "30歲~39歲", "29歲以下"
      ],
      axisBorder: {
        show: false, //是否顯示左側邊緣的刻線
      },
      labels: {
        style: {
          colors: ["#8a8a8a"], //x刻線的文字顏色
        },
        formatter: function (value, timestamp, opts) {
          return Math.abs(value);
        },
      },
      //x軸刻線名稱
      title: {
        text: xTitle || undefined,
        offsetX: 0,
        offsetY: 0,
        style: {
          color: "#8A8A8A",
          fontSize: "12px",
          fontFamily: "Helvetica, Arial, sans-serif",
          fontWeight: 600,
          cssClass: "apexcharts-xaxis-title",
        },
      },
    },
    /* y軸刻線設定 */
    yaxis: {
      show: true,
      labels: {
        style: {
          fontSize: "12px",
          fontFamily: "Noto Sans TC, sans-serif",
          colors: ["#8A8A8A"],
        },
      },
      //x軸刻線名稱
      title: {
        text: yTitle || undefined,
        offsetX: 0,
        offsetY: 0,
        style: {
          color: "#8A8A8A",
          fontSize: "12px",
          fontFamily: "Helvetica, Arial, sans-serif",
          fontWeight: 600,
          cssClass: "apexcharts-xaxis-title",
        },
      },
    },
    stroke: {
      width: 1,
      colors: ["#fff"],
    },

    grid: {
      xaxis: {
        lines: {
          show: false,
        },
      },

      //整個網格的偏移
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      },
    },
    tooltip: tooltip || {
      x: {
        formatter: function (val) {
          return val;
        },
      },
      y: {
        formatter: function (val) {
          const yUnit = unit || "人";
          return Math.abs(val) + yUnit;
        },
      },
    },
    responsive: responsive || [
      {
        options: {
          chart: {
            width: 100,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
    noData: {
      text: "此時間範圍無資料",
      align: "center",
      verticalAlign: "middle",
      offsetX: 0,
      offsetY: -15,
      style: {
        color: "#8A8A8A",
        fontSize: "14px",
      },
    },
  };
}

export default sexualBarOption;
