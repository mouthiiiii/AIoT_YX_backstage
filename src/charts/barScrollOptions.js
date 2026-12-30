/* 有卷軸的長條圖，圖表的部分 */
/* 搭配barScrollXAxis.js */
function barScrollOptions(params) {
  const Data = params;

  if (!Data) {
    return {
      chart: {
        type: "bar",
      },
      noData: {
        text: "此時間範圍無資料",
        align: "center",
        verticalAlign: "top",
        offsetX: 0,
        offsetY: 40,
        style: {
          color: "#c4c4c4",
          fontSize: "14px",
          fontFamily: "Noto Sans TC",
          fontWeight: 400,
        },
      },
    };
  } else {
    const changeDataLabelPosition = () => {
      // 抓apexchats dataLabel的class並修改x軸位置
      const dataLabels = document.querySelectorAll(".apexcharts-datalabel");
      dataLabels.forEach((item) => {
        item.setAttribute("x", 0); //設定dataLabel的x軸位置
      });
    };

    const height =
      Data.dataLength === 0 || undefined ? "auto" : `${53 * Data.dataLength}px`;
    // 為了配合版面設計，要根據資料多寡來調整高度
    // 注意沒資料時也要給一定的高度，否則noData的文字會被遮住

    return {
      chart: {
        type: "bar",
        height: height, //會影響每條的高度
        toolbar: {
          show: true,
          tools: {
            download: false,
          },
        },
        events: {
          // 預設DataLabel位置會受bar長度的影響，在繪圖時透過changeDataLabelPosition()統一修改靠左
          mounted: function () {
            changeDataLabelPosition();
          },
          updated: function () {
            changeDataLabelPosition();
          },
        },
      },
      colors: ["#71AFB6"],
      plotOptions: {
        bar: {
          barHeight: "8px",
          horizontal: true,
          spacing: 10,
          dataLabels: {
            position: "bottom",
          },
        },
      },
      dataLabels: {
        enabled: true,
        textAnchor: "start", //文本相對於 dataLabel 繪圖位置的對齊方式。
        offsetY: -15, //調整與長條的距離
        style: {
          fontSize: "15px",
          colors: ["#8a8a8a"],
          fontWeight: "400",
          fontFamily: "Roboto",
        },
        formatter: function (val, { seriesIndex, dataPointIndex, w }) {
          let name = w.globals.labels[dataPointIndex]; //<---顯示source
          return name;
        },
      },
      xaxis: {
        categories: Data.xCategory,
        labels: {
          show: false,
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        show: false,
        labels: {
          show: false,
          maxWidth: 0,
          offsetX: 0,
        },
      },
      grid: {
        show: false, //不顯示網格
        padding: {
          //整個網格的偏移
          top: -25,
          right: 0,
          bottom: 0,
          left: 10,
        },
      },
      tooltip: {
        y: {
          show: true,
          formatter: function (y) {
            return y?.toLocaleString();
          },
        },
        shared: true,
        intersect: false,
        followCursor: true,
      },
      noData: {
        text: "此時間範圍無資料",
        align: "center",
        verticalAlign: "top",
        offsetX: 0,
        offsetY: 70,
        style: {
          color: "#c4c4c4",
          fontSize: "14px",
          fontFamily: "Noto Sans TC",
          fontWeight: 400,
        },
      },
    };
  }
}
export default barScrollOptions;
