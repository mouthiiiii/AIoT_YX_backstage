<script setup>
import { onMounted, ref } from "vue";
import { useToast } from "primevue/usetoast";
import * as XLSX from "xlsx";

import DateOption from "../components/ListOption/DateOption.vue";

import { postGetEmailList } from "../api/apiApp";

const toast = useToast();

const defaultDate = ref({
  start: "",
  end: ""
})

const date = ref({
  start: "",
  end: "",
});

const data = ref([]);

async function apiPostGetEmailList() {
  data.value = []
  try {
    const response = await postGetEmailList({
      first_date: date.value.start,
      last_date: date.value.end
    })

    response.data.forEach((e) => {
      data.value = [...data.value, {
        email: e
      }]
    })
    const worksheet = XLSX.utils.json_to_sheet(data.value);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, `拍貼機用戶資料 ${date.value.start}-${date.value.end}.xlsx`);
  } catch (error) {
    console.error(error)
  }
}

function formatDateToISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份從0開始，所以加1
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}T00:00:00`;
}


function getScheduleValue(e) {
  date.value.start = e.start.split(' ')[0];
  date.value.end = e.end.split(' ')[0];
  console.log(date.value)
}

function remit() {
  apiPostGetEmailList()
  
}

onMounted(() => {
  const today = new Date();
  const end = formatDateToISO(today);
  const oneWeekEarly = new Date(today);
  oneWeekEarly.setDate(today.getDate() - 7);
  const start = formatDateToISO(oneWeekEarly);

  defaultDate.value.start = start
  defaultDate.value.end = end
})
</script>

<template>
  <section class="sticker-data">
    <div class="flex items-center justify-between h-[40px] mr-[30px]">
      <div class="subject">拍貼機數據</div>
    </div>

    <div class="card">
      <div class="card-wrapper">
        <ul class="content-upload">
          <li class="flex justify-between">
            <div class="flex">
              <div class="option">下載寄送名單</div>
              <DateOption
                class="value ml-[20px]"
                :defaultDate="defaultDate"
                :resetBtn="false"
                @getScheduleValue="getScheduleValue"
              />
            </div>
            <button class="btn-mix w-[168px]" type="button" @click="remit">
              匯出寄送名單
            </button>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
<style lang="scss" scoped>
.sticker-data {
  .content-upload {
    li {
      margin-bottom: 24px;
      .option {
        font-size: 18px;
        color: #71afb6;
        height: 40px;
        display: flex;
        align-items: center;
        margin-right: 24px;
      }
      .value {
        width: 600px;
      }
      &:last-of-type {
        margin-bottom: 0;
      }
    }
  }
}
</style>
