<script setup>
import { onMounted, ref } from "vue";
import DailyDeviceStay from "../components/ImageData/DailyDeviceStay.vue";
import CustomProperty from "../components/ImageData/CustomProperty.vue";
import CustomAge from "../components/ImageData/CustomAge.vue";
import Tab from "../components/Tab.vue"
import Select from "../components/Select.vue"

//picture
import viewPeople from "../assets/imageData/viewPeople.svg";
import viewGroup from "../assets/imageData/viewGroup.svg";
import stayTime from "../assets/imageData/stayTime.svg";
import usePeople from "../assets/imageData/usePeople.svg";
import redUpArrow from "../assets/redUpArrow.svg";
import greenDownArrow from "../assets/greenDownArrow.svg";
import DateSelect from "../components/DateSelect.vue";

import {
  postAgeGenderLayerData,
  postDetectData,
  postTimelineData,
  postCustomerTypeData
} from "../api/apiImageInfo";

const tabList = ["全部", "機台A", "機台B"];
const visitorAmountMale = ref(0)
const visitorAmountFemale = ref(0)

const defaultTab = ref('全部')
const startDate = ref("");
const endDate = ref("");

const propsTimeLineRenderData = ref({})
const propsCustomerTypeData = ref([])
const propsAgeGenderLayerData = ref()

const dashboardList = ref([
  {
    title: "機台閱覽人數",
    unit: "人",
    img: viewPeople,
    imgStyle: "height:60px",
    data: 0,
    ratio: 0,
  },
  {
    title: "機台閱覽人群數",
    unit: "群",
    img: viewGroup,
    imgStyle: "height:50px",
    data: 0,
    ratio: 0,
  },
  {
    title: "平均機台停留時間",
    unit: "秒",
    img: stayTime,
    imgStyle: "height:50px",
    data: 0,
    ratio: 0,
  },
  {
    title: "總點擊次數",
    unit: "次",
    img: usePeople,
    imgStyle: "height:50px",
    data: 0,
    ratio: 0,
  },
]);

async function apiPostAgeGenderLayerData(first_date, last_date, machine) {
  // 撈取各年齡層訪客數
  try {
    const response = await postAgeGenderLayerData({
      first_date: first_date,
      last_date: last_date,
      machine: machine || 'all'
    })
    console.log(response.data.Data)
    propsAgeGenderLayerData.value = response.data.Data.counts
    visitorAmountMale.value = response.data.Data.total_male
    visitorAmountFemale.value = response.data.Data.total_female
  } catch (error) {
    console.error(error)
  }
}

async function apiPostDetectData(first_date, last_date, machine) {
  // 撈取機台操作數據
  try {
    const response = await postDetectData({
      first_date: first_date,
      last_date: last_date,
      machine: machine || 'all'
    })
    dashboardList.value.forEach(e => {
      e.data = response.data.Data[e.title].value
      e.ratio = response.data.Data[e.title].rate
    })
  } catch (error) {
    console.error(error)
  }
}

async function apiPostTimelineData(first_date, last_date, machine) {
  // 撈取每日個群體訪問次數/停留數據
  try {
    const response = await postTimelineData({
      first_date: first_date,
      last_date: last_date,
      machine: machine || 'all'
    })
    propsTimeLineRenderData.value = response.data.Data
    console.log(response.data.Data)
  } catch (error) {
    console.error(error)
  }
}

async function apiPostCustomerTypeData(first_date, last_date, machine) {
  try {
    const response = await postCustomerTypeData({
      first_date: first_date,
      last_date: last_date,
      machine: machine || []
    })
    propsCustomerTypeData.value = response.data.Data.屬性占比
  } catch (error) {
    console.error(error)
  }
}

function emitChangeTimeRange(start, end) {
  if(start.value) {
    startDate.value = start.value;
    endDate.value = end.value;
  } else {
    startDate.value = start,
    endDate.value = end
  }
  
  if(defaultTab.value === "全部") {
    apiPostAgeGenderLayerData(startDate.value, endDate.value)
    apiPostTimelineData(startDate.value, endDate.value)
    apiPostDetectData(startDate.value, endDate.value)
    apiPostCustomerTypeData(startDate.value, endDate.value)
  } else {
    apiPostAgeGenderLayerData(startDate.value, endDate.value, defaultTab.value.slice(2))
    apiPostTimelineData(startDate.value, endDate.value, defaultTab.value.slice(2))
    apiPostDetectData(startDate.value, endDate.value, defaultTab.value.slice(2))
    apiPostCustomerTypeData(startDate.value, endDate.value, defaultTab.value.slice(2))
  }
}

function getActiveTable(e) {
  // 取得現在 tab 的狀態
  console.log(e.slice(2))
  defaultTab.value = e
  if(defaultTab.value === "全部") {
    apiPostAgeGenderLayerData(startDate.value, endDate.value)
    apiPostTimelineData(startDate.value, endDate.value)
    apiPostDetectData(startDate.value, endDate.value)
    apiPostCustomerTypeData(startDate.value, endDate.value)
  } else {
    apiPostAgeGenderLayerData(startDate.value, endDate.value, defaultTab.value.slice(2))
    apiPostTimelineData(startDate.value, endDate.value, defaultTab.value.slice(2))
    apiPostDetectData(startDate.value, endDate.value, defaultTab.value.slice(2))
    apiPostCustomerTypeData(startDate.value, endDate.value, defaultTab.value.slice(2))
  }
  // TODO: 打 api 修改顯示數據
}

onMounted(() => {
  
})
</script>
<template>
  <div class="container gap-y-[25px]">
    <ul class="flex justify-between">
      <li class=" flex items-center">
        <div class="path-title mr-[25px]">人臉數據資料</div>
        <Tab :tabList="tabList" :defaultTab="defaultTab" @getActiveTable="getActiveTable" />
      </li>
      <li>
        <DateSelect @changeTimeRange="emitChangeTimeRange" />
      </li>
    </ul>
    <ul class="flex gap-[25px]">
      <li
        v-for="data in dashboardList"
        :key="data.title"
        class="dash-board flex-1 flex justify-center"
      >
        <div class="w-[50%] flex items-center justify-center">
          <img :src="data?.img" :alt="data.title" :style="data?.imgStyle" />
        </div>
        <div class="w-[50%]">
          <div class="dash-board-title">
            {{ data?.title }}
          </div>
          <div class="mt-[15px] text-left text-[22px]">
            {{ data?.data?.toLocaleString() || "--" }} ({{ data?.unit }})
          </div>
          <div
            class="flex mt-[10px]"
            :class="data?.ratio > 0 ? 'text-red' : 'text-blueGreen'"
          >
            <img
              :src="data?.ratio > 0 ? redUpArrow : greenDownArrow"
              alt="三角形"
              class="arrow-icon"
            />
            <h5>{{ data?.ratio > 0 ? "+" : "" }}</h5>
            <h5>{{ data?.ratio }}</h5>
            <span>%</span>
          </div>
        </div>
      </li>
    </ul>
    <DailyDeviceStay :renderData="propsTimeLineRenderData" />
    <CustomProperty :renderData="propsCustomerTypeData" />

    <div class="flex gap-[25px]">
      <CustomAge class="w-[75%]" :renderData="propsAgeGenderLayerData" />
      <div class="w-[25%] h-[309px]">
        <div class="dash-board h-[145px]">
          <div>
            <div class="dash-board-title h-[80px]">
            {{ '男性訪客總人數' }}
          </div>
          </div>
          <div class="flex justify-between text-[22px]">
            <div>{{ visitorAmountMale.toLocaleString() }}</div>
            <div>(人)</div>
          </div>
        </div>
        <div class="dash-board h-[145px] mt-[20px]">
          <div>
            <div class="dash-board-title h-[80px]">
            {{ '女性訪客總人數' }}
          </div>
          </div>
          <div class="flex justify-between text-[22px]">
            <div>{{ visitorAmountFemale.toLocaleString() }}</div>
            <div>(人)</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style coped>
.dash-board {
  padding: 19.5px 28px;
}
.dash-board-title {
  text-align: left;
  white-space: nowrap;
}
.arrow-icon {
  width: 10px;
  margin-right: 8px;
}
</style>
