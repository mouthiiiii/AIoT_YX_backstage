<template>
  <!-- Modal -->
  <div class="modal-bg">
    <transition name="slide-fade">
      <ul class="modal-contents" ref="customDataPickerModal">
        <li class="header">
          <i class="pi pi-times cursor-pointer" @click="closeModal"></i>
        </li>
        <hr />
        <li class="body">
          <VDatePicker
            v-model.range="customerDate"
            expanded
            range
            :from-page="{ month: endMonth, year: endYear }"
            :min-date="hasDataStart"
            :max-date="hasDataEnd"
            @dayclick="onDayClick"
          />
          <VDatePicker
            v-model.range="customerDate"
            range
            :from-page="{ month: endMonth, year: endYear }"
            :min-date="hasDataStart"
            :max-date="hasDataEnd"
            :popover="false"
            @dayclick="onDayClick"
          >
            <template v-slot="{ inputValue={}, inputEvents={} }">
              <div class="flex items-center justify-center mt-2">
                <input
                  :value="inputValue.start"
                  v-on="inputEvents.start"
                  class="ps-2 date-picker-input"
                />
                <span style="margin: 0 5px">-</span>
                <input
                  :value="inputValue.end"
                  v-on="inputEvents.end"
                  class="ps-2 date-picker-input"
                />
              </div>
            </template>
          </VDatePicker>
          <button
            class="btn-basic-dark confirm-btn"
            @click="confirmDateRange"
            data-gtm="time-range-option"
          >
            選取
          </button>
        </li>
      </ul>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from "vue";
import moment from "moment";
import { onClickOutside } from "@vueuse/core";
import { useDateRangeStore } from "../store/useDateRangeStore";
import { storeToRefs } from "pinia";

const emits = defineEmits(["customDatePicked", "closeModal"]);
const props = defineProps({
  dateRange: {
    type: Object,
  },
  //最早有資料的時間
  hasDataStart: {
    type: String,
    default: "2023-06-30",
  },
  //最晚有資料的時間
  hasDataEnd: {
    type: String,
    default: moment(new Date()).format("YYYY-MM-DD"),
  },
  customDateModalId: {
    type: String,
    default: "customDatePickerTestModal",
  },
});

const dateRangeStore = useDateRangeStore();
const { selectedStartDate, selectedEndDate } = storeToRefs(dateRangeStore);

const hasDataStart = computed(() => {
  return new Date(props.hasDataStart);
});
const hasDataEnd = computed(() => {
  return new Date();
});

//預設選擇的時間區間
const customerDate = ref({
  start: moment(new Date()).format("YYYY-MM-DD"),
  end: moment(new Date()).format("YYYY-MM-DD"),
});
const customDate = ref({});
const endYear = ref(moment(new Date("2022-02-01")).year());
const endMonth = ref(0);
const customDataPickerModal = ref(null);
onClickOutside(customDataPickerModal, () => {
  closeModal();
});

function closeModal() {
  emits("closeModal");
}

watch(
  () => props.dateRange,
  (val) => {
    console.log(val);
    endYear.value = moment(val.end).year();
    endMonth.value = moment(val.end).month() + 1;
    customDate.value = val;
  },
  { deep: true }
);
{
  props.startDate;
}

//變更選擇的自訂時間區間 
watch(
  [selectedStartDate, selectedEndDate],
  (timeRange) => {
    customerDate.value = {
      start: timeRange[0],
      end: timeRange[1],
    };
  },
  { immediate: true }
);

onMounted(() => {
  endYear.value = moment(props.dateRange.end).year();
  endMonth.value = moment(props.dateRange.end).month() + 1;
  customDate.value = props.dateRange;
});

/**
 * click行事曆上的日期
 * @param {Obeject} day 套件的日期資訊
 */
const onDayClick = (day) => {
  // console.log("選擇了時間", day);
  endYear.value = day.year;
  endMonth.value = day.month;
};

/**
 * 送出選擇的時間，更新Pinia
 */
const confirmDateRange = () => {
  const start = moment(customerDate.value?.start).format("YYYY-MM-DD");
  const end = moment(customerDate.value?.end).format("YYYY-MM-DD");
  const obj = {
    start,
    end,
  };
  emits("customDatePicked", obj);
  emits("closeModal");
};
</script>

<style scoped>
.confirm-btn {
  padding: 6px 12px;
  margin-top: 12px;
}
.header {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: end;
  padding: 0 12px;
}
.body {
  position: relative;
  flex: 1 1 auto;
  padding: 16px;
}
.modal-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  overflow-y: auto;
  overflow-x: hidden;
}
.modal-contents {
  width: 500px;
  background-color: white;
  opacity: 1;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  overflow: hidden;

  font-family: "Noto Sans TC", sans-serif;
  font-size: 18px;
  color: #575757;
}
.date-text-input .vc-popover-content-wrapper {
  display: none;
}
.date-picker-input {
  width: 45%;
  height: 40px;
  border: 1px solid #c4c4c4;
  border-radius: 10px;
}
/* 進場動畫 */
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
  transition-delay: 0.1s;
}

.slide-fade-leave-active {
  transition: all 0.3s linear;
  transition-delay: 0.1s;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-30px);
  opacity: 0;
}
</style>
