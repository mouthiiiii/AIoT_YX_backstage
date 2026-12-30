<script setup>
import { ref, onMounted, watch, toRef } from "vue";

import arrowTurn from "../../assets/arrowTurn.svg";
import calendar from "../../assets/calendar.svg";
import clock from "../../assets/clock.svg";
import { renderToString } from "vue/server-renderer";

const props = defineProps({
  defaultDate: Object,
  disabled: Boolean,
  resetBtn: Boolean,
  resetDefaultDate: Object,
})

const emit = defineEmits(["getScheduleValue"]);

const date = ref([]);
const startTime = ref({});
const endTime = ref({});

const format = () => {
  const startDay = date.value[0].getDate().toString().padStart(2, '0');
  const startMonth = (date.value[0].getMonth() + 1).toString().padStart(2, '0');
  const startYear = date.value[0].getFullYear();

  const endDay = date.value[1].getDate().toString().padStart(2, '0');
  const endMonth = (date.value[1].getMonth() + 1).toString().padStart(2, '0');
  const endYear = date.value[1].getFullYear();

  return `${startYear}/${startMonth}/${startDay} - ${endYear}/${endMonth}/${endDay}`;
}

const extractTime = (dateString) => {
  // console.log(dateString)
  let timeString = ''
  if(dateString.indexOf("T") !== -1) {
    timeString = dateString.split('T')[1];
  } else {
    timeString = dateString.split(' ')[1];
  }
  const [hours, minutes] = timeString.split(':').map(Number);

  return { hours, minutes };
}

function reset() {
  console.log(props.resetDefaultDate)
  if(props.resetDefaultDate) {
    date.value = [new Date(props.resetDefaultDate.start), new Date(props.resetDefaultDate.end)];
  } else {
    const firstDate = new Date();
    const secondDate = new Date(firstDate.getTime() + 7 * 24 * 60 * 60 * 1000)
    date.value = [firstDate, secondDate];
  }
  startTime.value = {
    hours: "00",
    minutes: "00",
  };
  endTime.value = {
    hours: "00",
    minutes: "00",
  };
}

watch([date, startTime, endTime], ([newDate, newStartTime, newEndTime]) => {
  emit("getScheduleValue", {
    start:
      newDate[0].toLocaleDateString("en-CA") +
      " " +
      "00:00:00",
    end:
      newDate[1].toLocaleDateString("en-CA") +
      " " +
      "23:59:59"
  });
});

watch(toRef(props, 'defaultDate'), (newValue, oldValue) => {
  if(newValue.start !== oldValue.start || newValue.end !== oldValue.end){
    const defaultStart = new Date(newValue.start)
    const defaultEnd = new Date(newValue.end.replace("T", " "))

    startTime.value = extractTime(newValue.start)
    endTime.value = extractTime(newValue.end)
    date.value = [defaultStart, defaultEnd]
  }
})

onMounted(() => {
  const startDate = new Date();
  const endDate = new Date(new Date().setDate(startDate.getDate() + 7));
  date.value = [startDate, endDate];
  startTime.value = {
    hours: new Date().getHours(),
    minutes: new Date().getMinutes(),
  };
  endTime.value = {
    hours: new Date().getHours(),
    minutes: new Date().getMinutes(),
  };
});
</script>
<template>
  <div class="flex items-center">
    <div class="date-blocker" v-if="disabled"></div>
    <VueDatePicker
      class="input_date"
      v-model="date"
      range
      :enable-time-picker="false"
      position="right"
      :format="format"
      :disabled="disabled"
      v-show="!disabled"
    >
      <template #input-icon>
        <!-- 移除套件 icon 用 -->
      </template>
      <template #calendar-icon>
        <img :src="calendar" alt="" />
      </template>
      <template #clear-icon>
        <img class="date_icon" :src="calendar" alt="" />
      </template>
    </VueDatePicker>

    <!-- <VueDatePicker class="input_time" v-if="false" v-model="startTime" time-picker :disabled="disabled">
      <template #input-icon>
      </template>
      <template #clock-icon>
        <img :src="clock" alt="" />
      </template>
      <template #clear-icon>
        <img class="date_icon" :src="clock" alt="" />
      </template>
    </VueDatePicker>

    <div class="dashed" v-if="false">-</div>

    <VueDatePicker class="input_time" v-if="false" v-model="endTime" time-picker :disabled="disabled">
      <template #input-icon>
      </template>
      <template #clock-icon>
        <img :src="clock" alt="" />
      </template>
      <template #clear-icon>
        <img class="date_icon" :src="clock" alt="" />
      </template>
    </VueDatePicker> -->

    <button class="btn-mix w-[100px] ml-[20px] flex" @click="reset" :disabled="disabled" v-if="resetBtn">
      <img :src="arrowTurn" alt="" />
      <div>重設</div>
    </button>
  </div>
</template>
<style lang="scss" scoped>
.date-blocker {
  height: 40px;
  width: 100%;
  margin-right: 20px;
  border: 1px solid #c4c4c4;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.input_date {
  // width: calc(100% - 600px);
  height: 40px;
  margin-right: 20px;
  .date_icon {
    position: absolute;
    right: 15px;
    top: 10px;
  }
}
.input_time {
  width: 220px;
  height: 40px;
  .date_icon {
    position: absolute;
    right: 15px;
    top: 10px;
  }
}
input[type="time"]::-webkit-calendar-picker-indicator {
  // 替換 input time 的 icon
  background: url("../../assets/clock.svg");
  background-repeat: no-repeat;
  background-position: center;
  cursor: pointer;
}

.dashed {
  font-size: 18px;
  color: #575757;
  margin-right: 10px;
  margin-left: 10px;
}
</style>
