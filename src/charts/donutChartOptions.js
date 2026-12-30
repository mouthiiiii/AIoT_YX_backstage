/* 可共用的圓餅圖設定 */
function donutChartOptions(param) {
  if (!param) {
    return {
      chart: {
        type: "donut",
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
    plotOptions, //Object。包裝多個參數
    dataLabels, //Object。圓餅圖上顯示的數值設定
    unit, //hover時顯示的單位
    extraData,
    extraUnit,
    responsive, //Array。RWD設定
  } = param;

  return {
    chart: {
      type: "donut",
    },
    colors: colorList || ["#63A7C8", "#FFA09D"],
    labels: labels || [],
    legend: legend || {
      position: "bottom",
    },
    plotOptions: plotOptions || {
      pie: {},
    },
    dataLabels: dataLabels || {
      enabled: true,
      style: { fontSize: "14px" },
      dropShadow: { enabled: true },
    },

    tooltip: {
      custom: function ({ series, seriesIndex, dataPointIndex, w }) {
        // console.log("所有圖表的資訊", w.globals);
        // console.log(series, seriesIndex, dataPointIndex)
        let Unit = unit || "人";
        if (extraData) {
          //假如有額外的資料要在hover時顯示的話
          const Data = extraData[seriesIndex]?.toLocaleString();
          const Text = extraUnit === "($)" ? "金額" : "人數";
          return (
            `<ul style="background-color:${w.globals?.colors[seriesIndex]}; padding:6px 10px 6px 10px;font-size:12px; font-weight:400">` +
            `<li>${labels[seriesIndex]}：${w.globals?.seriesTotals[
              seriesIndex
            ]?.toLocaleString()}${Unit}</li>` +
            `<li>${Text}：${Data}${extraUnit}</li>` +
            "</ul>"
          );
        } else {
          return (
            `<ul style="background-color:${w.globals.colors[seriesIndex]}; padding:6px 10px 6px 10px;font-size:12px; font-weight:400">` +
            `<li>${labels[seriesIndex]}：${w.globals.seriesTotals[
              seriesIndex
            ]?.toLocaleString()}${Unit}</li>` +
            "</ul>"
          );
        }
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

export default donutChartOptions;
