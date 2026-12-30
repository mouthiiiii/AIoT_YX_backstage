/* 有卷軸的長條圖，x軸的部分 */
/* 搭配barScrollOptions.js */
function barScrollXAxis(params) {
  const Data = params;
  if (!params) {
    return {
      chart: {
        type: "bar",
        toolbar: { show: false },
      },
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

  return {
    chart: {
      type: "bar",
      height: 310,
      toolbar: {
        show: true,
        tools: {
          download: false,
        },
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: Data.xCategory,
      title: {
        text: Data.xTitle,
        style: {
          color: "#8A8A8A",
          fontSize: "12px",
          fontFamily: "Noto Sans TC",
          fontWeight: 400,
        },
      },
      labels: {
        style: {
          colors: ["#8a8a8a"],
        },
        formatter: function (value) {
          return value?.toLocaleString();
        },
      },
    },
    yaxis: {
      show: false,
    },
    grid: {
      show: false, //不顯示網格
      padding: {
        //整個網格的偏移
        top: 0,
        right: 5,
        bottom: 0,
        left: -5,
      },
    },
  };
}
export default barScrollXAxis;
