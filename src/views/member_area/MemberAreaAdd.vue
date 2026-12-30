<script setup>
import { onMounted, ref, watch } from "vue";
import { useToast } from "primevue/usetoast";

import Pagination from "../../components/Pagination.vue";
import SlotList from "../../components/SlotList.vue";

import SelectOption from "../../components/ListOption/SelectOption.vue";
import InputOption from "../../components/ListOption/InputOption.vue";
import UploadOption from "../../components/ListOption/UploadOption.vue";
import Dialog from "../../components/Dialog/Dialog.vue";
import DateOption from "../../components/ListOption/DateOption.vue";
import TextAreaOption from "../../components/ListOption/TextAreaOption.vue";
import RadioOption from "../../components/ListOption/RadioOption.vue";

import magnifier from "../../assets/magnifier.svg";
import camera from "../../assets/camera.svg";
import eye from "../../assets/eye.svg";

import {
  postListMembersInfo,
  postDeleteMembersInfo,
} from "../../api/apiApp";
import { postUploadCamera } from "../../api/apiApp";
import { useMemberareaStore } from "../../store/memberarea/memberareaStore";

const toast = useToast();
const memberareaStore = useMemberareaStore()


const slotSearchFilter = ref(""); // 消息名單搜尋框的值
const slotList = ref([]);
const activeSlot = ref(""); // 正在顯示的資料標題

const pageTotal = ref(1); // 分頁總頁數
const initParams = ref(""); // 初始化分頁

const isPreviewing = ref(false); // 預覽開關

const isUploading = ref(false); // 是否處遇上傳中的狀態

const validation = ref([]);

async function apiPostListMembersInfo(page) {
  try {
    const response = await postListMembersInfo({
      search: slotSearchFilter.value || "all",
    });
    pageTotal.value = Math.ceil(response.data.length / 7);
    if (page) {
      // page = 1
      for (let i = (page - 1) * 7; i < page * 7; i++) {
        if (response.data[i]) {
          slotList.value[i % 7] = {
            name: response.data[i].info_name,
            info_mark: response.data[i].info_mark,
          };
        }
      }
    } else {
    }
  } catch (error) {
    console.log(error);
  }
}

async function apiPostDeleteMembersInfo(info_name) {
  try {
    const response = await postDeleteMembersInfo({
      info_name: info_name,
    });
    console.log(info_name);
    toast.add({
      severity: "warn",
      summary: "刪除成功!",
      life: 10000,
    });
    slotList.value = [];
    initParams.value = "init";
    apiPostListMembersInfo(1);
  } catch (error) {
    toast.add({
      severity: "error",
      summary: "刪除失敗!",
      life: 10000,
    });
    console.error(error);
  }
}

async function apiPostUploadCamera(base64_img) {
  const Data = new FormData();
  Data.append("base64_img", base64_img);
  try {
    const response = await postUploadCamera(Data);
    return response.data;
  } catch (error) {
    console.error(error);
  }
}

function emitActivePage(page) {
  slotList.value = [];
  apiPostListMembersInfo(page);
}

function emitNewSlot() {
  memberareaStore.resetData()
  memberareaStore.setTaskType(0)
}

function emitGetSlot(slot) {
  // 點擊消息名單
  console.log(slot);
  activeSlot.value = slot.name;
  memberareaStore.setData(slot.name)
  memberareaStore.setTaskType(1)
}

function emitDeleteSlot(info_name) {
  apiPostDeleteMembersInfo(info_name);
  memberareaStore.resetData()
  memberareaStore.setTaskType(0)
}

function getTitleValue(e) {
  // 取得標題 input 的值
  memberareaStore.changeData('info_name', e)
}

function getCoverImg(file) {
  // 取得封面圖片
  if (file && file instanceof File) {
    // File to Image
    const reader = new FileReader();
    reader.onload = async (e) => {
      memberareaStore.changeData('small_image', {
        name: file.name,
        url: await apiPostUploadCamera(e.target.result)
      })
    };
    reader.readAsDataURL(file);
  }
}

function getInnerImg(file) {
  // 取得內頁圖片
  if (file && file instanceof File) {
    // File to Image
    const reader = new FileReader();
    reader.onload = async (e) => {
      memberareaStore.changeData('large_image', {
        name: file.name,
        url: await apiPostUploadCamera(e.target.result)
      })
    };
    reader.readAsDataURL(file);
  }
}

function getScheduleValue(e) {
  // 取得檔期時間
  memberareaStore.changeData('info_start', e.start)
  memberareaStore.changeData('info_end', e.end)
}

function getCampaingValue(e) {
  // 取得廣告時間
  memberareaStore.changeData('campaign_start', e.start)
  memberareaStore.changeData('campaign_end', e.end)
}

function getIsContinueListing() {
  // 取得檔期是否無限期
  memberareaStore.toggleScheduleInfinite()
}

function getRemarkValue(e) {
  // 取得備註 input 的值
  memberareaStore.changeData('note', e)
}

function getContentValue(e) {
  // 取得內容 input 的值
  memberareaStore.changeData('detail', e)
}

function getSlideToggle(e) {
  memberareaStore.changeData('play', e === '是')
}

function previewModal() {
  isPreviewing.value = true;
}

function closePreview() {
  isPreviewing.value = false;
}

async function save() {
  if(memberareaStore.task_type === 1) {
    try {
      await postDeleteMembersInfo({
        info_name: activeSlot.value
      })
    } catch (error) {
      console.error(error)
    }
  }
  memberareaStore.uploadData(() => {
    toast.add({
      severity: "success",
      summary: "儲存成功!",
      life: 10000,
    })
    memberareaStore.resetData()
    slotList.value = [];
    initParams.value = "init";
    apiPostListMembersInfo(1);
  }, (e) => {
    validation.value = e
  })
}

onMounted(() => {
  apiPostListMembersInfo(1);
});

watch(slotSearchFilter, () => {
  slotList.value = [];
  initParams.value = "init";
  apiPostListMembersInfo(1);
});
</script>
<template>
  <Dialog :infoHeight="'570px'" @closeModal="closePreview" v-if="isPreviewing">
    <div class="dialog">
      <div class="dialog-header">
        <div class="dialog-title">{{ memberareaStore.data.info_name.value }}</div>
        <div class="dialog-remark">{{ memberareaStore.data.note.value }}</div>
      </div>
      <div class="dialog-content">
        <div>
          <img :src="memberareaStore.data.large_image.value.url" alt="" />
        </div>
        <div class="mt-[20px]" style="white-space: pre-wrap">
          {{ memberareaStore.data.detail.value }}
        </div>
      </div>
    </div>
  </Dialog>
  <div class="card">
    <div class="card-wrapper h-[223px]">
      <div class="header">
        <div class="flex">
          <div class="title">會員活動</div>
          <div class="input">
            <img :src="magnifier" alt="" />
            <input
              type="text"
              v-model="slotSearchFilter"
              placeholder="搜尋名單名稱"
            />
          </div>
          <!-- <Select
            class="w-[250px]"
            :list="filterList"
            :dropArrowColor="'#71AFB6'"
            :optionWidth="'250px'"
            @getSelectValue="emitTabType"
          /> -->
        </div>
        <Pagination
          :total="pageTotal"
          :initParams="initParams"
          @emitActivePage="emitActivePage"
        />
      </div>
      <SlotList
        :slotList="slotList"
        :model="memberareaStore.task_type"
        @newData="emitNewSlot"
        @getSlot="emitGetSlot"
        @deleteSlot="emitDeleteSlot"
      />
    </div>
  </div>
  <div class="card">
    <div class="card-wrapper">
      <div class="header">
        <div class="title">
          資料上傳<span class="ml-[8px] mt-[-10px]" style="color: #ff0000"
            >*</span
          ><span style="color: #575757">為必填欄位</span>
        </div>
      </div>
      <ul class="content-upload">
        <li>
          <div class="option">
            標題<span class="ml-[3px] mt-[-10px]" style="color: #ff0000"
              >*</span
            >
          </div>
          <InputOption
            class="value"
            :defaultInput="memberareaStore.data.info_name.value"
            :limit="28"
            :remark="true"
            :required="{
              enable: validation.includes('info_name'),
              remind: '請輸入標題'
            }"
            @getInputValue="getTitleValue"
            @click="validation = []"
          />
        </li>
        <li>
          <div class="option">
            封面圖片<span class="ml-[3px] mt-[-10px]" style="color: #ff0000"
              >*</span
            >
          </div>
          <UploadOption
            class="value"
            :defaultFile="memberareaStore.data.small_image.value.name"
            :uploadLimit="'寬度640px高度360px'"
            :required="{
              enable: validation.includes('small_image'),
              remind: '請上傳圖片'
            }"
            :requiredStatus="'請上傳圖片'"
            @getUploadFile="getCoverImg"
            @click="validation = []"
          />
        </li>
        <li>
          <div class="option">內頁圖片</div>
          <UploadOption
            class="value"
            :defaultFile="memberareaStore.data.large_image.value.name"
            :uploadLimit="'寬度2048px高度不限'"
            @getUploadFile="getInnerImg"
          />
        </li>
        <li>
          <div class="option">活動時間</div>
          <div class="value">
            <DateOption
              :style="{ opacity: memberareaStore.scheduleInfinite ? 0.3 : 1 }"
              :disabled="memberareaStore.scheduleInfinite"
              :defaultDate="{
                start: memberareaStore.data.campaign_start.value,
                end: memberareaStore.data.campaign_end.value,
              }"
              :resetBtn="true"
              @getScheduleValue="getCampaingValue"
            />
            <RadioOption
              class="mt-[10px]"
              :list="['無限期']"
              :defaultOption="memberareaStore.scheduleInfinite ? '無限期' : ''"
              :borderRadius="'4px'"
              @getRadioValue="getIsContinueListing"
            />
          </div>
        </li>
        <li>
          <div class="option">上架時間</div>
          <div class="value">
            <DateOption
              :style="{ opacity: memberareaStore.scheduleInfinite ? 0.3 : 1 }"
              :disabled="memberareaStore.scheduleInfinite"
              :defaultDate="{
                start: memberareaStore.data.info_start.value,
                end: memberareaStore.data.info_end.value,
              }"
              :resetBtn="true"
              :resetDefaultDate="{
                 start: memberareaStore.data.campaign_start.value,
                 end: memberareaStore.data.campaign_end.value,
              }"
              @getScheduleValue="getScheduleValue"
            />
          </div>
        </li>
        <li>
          <div class="option">備註</div>
          <InputOption
            class="value"
            :defaultInput="memberareaStore.data.note.value"
            :limit="14"
            :remark="true"
            @getInputValue="getRemarkValue"
          />
        </li>
        <li>
          <div class="option">內容</div>
          <TextAreaOption
            class="value"
            :defaultTextarea="memberareaStore.data.detail.value"
            @getTextareaValue="getContentValue"
          />
        </li>
        <li>
          <div class="option">輪播上架</div>
          <RadioOption
            class="value"
            :list="['是', '否']"
            :defaultOption="memberareaStore.data.play.value ? '是' : '否'"
            :borderRadius="'50%'"
            @getRadioValue="getSlideToggle"
          />
        </li>
      </ul>
    </div>
  </div>
  <div class="footer">
    <button class="btn-light w-[160px]" type="button" @click="previewModal">
      <img :src="eye" alt="" />
      <div>預覽模板</div>
    </button>
    <button
      class="btn-mix w-[124px]"
      type="button"
      @click="save"
      :disabled="isUploading"
    >
      <img :src="camera" alt="" />
      <div v-if="!memberareaStore.task_type">建立</div>
      <div v-else>儲存</div>
    </button>
  </div>
</template>
<style lang="scss" scoped>
.dialog {
  padding: 20px;
  .dialog-header {
    text-align: start;
    margin-right: 30px;
    margin-left: 30px;
    font-family: GenSenRounded;
    .dialog-schedule {
      font-size: 20px;
      color: #a17d3f;
    }
    .dialog-title {
      font-weight: 700;
      font-size: 24px;
      color: #303030;
    }
    .dialog-remark {
      font-size: 16px;
      color: #303030;
    }
  }
  .dialog-content {
    margin-top: 20px;
    margin-right: 30px;
    margin-left: 30px;
    img {
      border-radius: 6px;
    }
  }
}

.header {
  display: flex;
  justify-content: space-between;
  .title {
    display: flex;
    align-items: center;
    height: 40px;
    font-size: 18px;
    color: #71afb6;
    margin-bottom: 15px;
    margin-right: 25px;
    .remark {
      color: #c4c4c4;
    }
  }
  .input {
    width: 250px;
    height: 40px;
    border: 1px solid #c4c4c4;
    border-radius: 10px;
    display: flex;
    align-items: center;
    margin-right: 25px;
    img {
      margin-right: 10px;
      margin-left: 15px;
    }
    input {
      width: 140px;
      font-size: 18px;
      line-height: 30px;
      &:focus {
        outline: none;
      }
      &::placeholder {
        font-size: 18px;
        color: #c4c4c4;
      }
    }
  }
}

.content-slot {
  margin-top: 20px;
  margin-bottom: -20px;
  .slot {
    display: inline-block;
    margin-right: 20px;
    margin-bottom: 20px;
    width: calc(25% - 15px);
    height: 40px;
    &:nth-of-type(4n) {
      margin-right: 0;
    }
    .slot-no-data {
      border: 2px dashed #71afb6;
    }
    .slot-item {
      background-color: #eaf3f4;
      color: #71afb6;
      .slot-name {
        text-align: start;
        width: calc(100% - 20px);
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
    }
    .active_slot {
      background: linear-gradient(to right, #b4dbdf 0%, #71aeb6 100%);
      color: #ffffff;
    }

    button {
      border-radius: 10px;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      padding-left: 20px;
      padding-right: 20px;
      font-size: 18px;
    }
  }
}
.content-upload {
  li {
    display: flex;
    margin-bottom: 24px;
    .option {
      width: 72px;
      box-sizing: border-box;
      font-size: 18px;
      color: #575757;
      display: flex;
      align-items: center;
      height: 40px;
      margin-right: 24px;
      white-space: nowrap;
    }
    .value {
      width: calc(100% - 96px);
    }
    &:last-of-type {
      margin-bottom: 0;
    }
  }
}
.footer {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  margin-right: 30px;
  margin-left: 30px;
  margin-bottom: 30px;
}
</style>
