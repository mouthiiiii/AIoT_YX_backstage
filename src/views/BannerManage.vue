<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "primevue/usetoast";
import { onClickOutside } from "@vueuse/core";
import draggable from "vuedraggable";

import Select from "../components/Select.vue";
import Dialog from "../components/Dialog/Dialog.vue";

import SVGPlus from "../assets/SVGPlus.vue";
import SVGDrag from "../assets/SVGDrag.vue";
import SVGAction from "../assets/SVGAction.vue";
import SVGPlusM from "../assets/SVGPlusM.vue";
import camera from "../assets/camera.svg";
import editPen from "../assets/editPen.svg";
import minusRemove from "../assets/minusRemove.svg";
import videoPlay from "../assets/videoPlay.png";

import {
  postUploadVideo,
  getListPlayInfo,
  postChangePlayRank,
  getListStandbyPlayInfo,
  postChangeStandbyPlayRank,
  postSaveVideoInfo2db,
  postUploadInformat,
  postDeleteInformation,
  postInformationPage,
  postUploadMembersInfo,
  postDeleteMembersInfo,
  postMembersInfoPage,
} from "../api/apiApp";

const toast = useToast();

const isListChange = ref(false); // 列表被改變

const homeList = ref([]); // 主頁輪播列表
const homeRemoveList = ref([]); // 主頁待下架輪播列表

const standbyList = ref([]); // 待機畫面輪播列表
const standbyRemoveList = ref([]); // 待機畫面待下架輪播列表

const fileInput = ref(null); // 檔案上傳元素

const oldIndex = ref();
const newIndex = ref();
const GhostingItem = ref("");

const actionHome = ref(null); // onClickOutside 判定元素 主頁輪播
const actionStandby = ref(null); // onClickOutside 判定元素 待機畫面輪播

const activeHomeAction = ref(); // 正在被設定的主頁輪播
const activeStandbyAction = ref(); // 正在被設定的待機畫面輪播

const settingToggle = ref(false); // 輪播設定彈窗開關
const dialogInfo = ref(); // 設定彈窗的內容
const dialogInput = ref(null); // 彈窗元素 => 輸入框

const removedShelvesToggle = ref(false); // 彈窗：下架確認
const temporaryInformation = ref({});

async function apiGetListPlayInfo() {
  try {
    const response = await getListPlayInfo();
    homeList.value = response.data.sort((a, b) => a.rank - b.rank);
    console.log(homeList.value);
  } catch (error) {
    console.error(error);
  }
}

async function apiGetListStandbyPlayInfo() {
  try {
    const response = await getListStandbyPlayInfo();
    standbyList.value = response.data.sort(
      (a, b) => a.standby_rank - b.standby_rank
    );
    console.log(standbyList.value);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostChangePlayRank(body) {
  try {
    await postChangePlayRank(body);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostChangeStandbyPlayRank(body) {
  try {
    await postChangeStandbyPlayRank(body);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostUploadVideo(file, params, duration) {
  standbyList.value = [
    {
      info_name: params.name,
      small_image: {
        name: params.name,
        url: "",
      },
      rank: 0,
      play_type: "video",
      play_times_standby: duration,
      is_new: true,
    },
    ...standbyList.value,
  ];
  try {
    const response = await postUploadVideo(file, params);
    standbyList.value[0].small_image.url = response.data.url;
  } catch (error) {
    console.error(error);
  }
}

async function apiPostSaveVideoInfo2db(
  name,
  videoLink,
  standby_rank,
  duration,
  task
) {
  try {
    const response = await postSaveVideoInfo2db(
      {
        info_name: name,
        play_type: "video",
        info_start: "2024-01-01 00:00:00",
        info_end: "2099-12-31 23:59:59",
        play: true,
        standby_rank: standby_rank,
        aws_path: videoLink,
        small_image: {
          name: name,
          url: videoLink,
        },
        play_times_standby: duration,
        play_times: 5,
      },
      {
        task: task,
      }
    );
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostUploadInformat(data) {
  try {
    const response = await postUploadInformat(data, {
      task_type: 0,
    });
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostDeleteInformation(info_name) {
  try {
    const response = await postDeleteInformation({
      info_name: info_name,
    });
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostInformationPage(info_name) {
  try {
    const response = await postInformationPage({
      info_name: info_name,
    });

    apiPostDeleteInformation(response.data.info_name);
    apiPostUploadInformat({
      info_name: response.data.info_name,
      tab_type: response.data.tab_type,
      category: response.data.category,
      brand_name: response.data.brand_name,
      info_start: response.data.info_start.replace("T", " "),
      info_end: response.data.info_end.replace("T", " "),
      detail: response.data.detail,
      small_image: response.data.small_image,
      large_image: response.data.large_image,
      note: response.data.note,
      play: false,
    });
  } catch (error) {
    console.error(error);
  }
}

async function apiPostUploadMembersInfo(data) {
  try {
    const response = await postUploadMembersInfo(data, {
      task_type: 0,
    });
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostDeleteMembersInfo(info_name) {
  try {
    const response = await postDeleteMembersInfo({
      info_name: info_name,
    });
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostMembersInfoPage(info_name) {
  try {
    const response = await postMembersInfoPage({
      info_name: info_name,
    });

    apiPostDeleteMembersInfo(response.data.info_name);
    apiPostUploadMembersInfo({
      info_name: response.data.info_name,
      tab_type: response.data.tab_type,
      category: response.data.category,
      brand_name: response.data.brand_name,
      info_start: response.data.info_start.replace("T", " "),
      info_end: response.data.info_end.replace("T", " "),
      detail: response.data.detail,
      small_image: response.data.small_image,
      large_image: response.data.large_image,
      note: response.data.note,
      play: false,
    });
  } catch (error) {
    console.error(error);
  }
}

function emitCloseDialog() {
  settingToggle.value = false;
}

function emitCloseDialogRemovedShelves() {
  removedShelvesToggle.value = false;
}

function emitGetMachine(machine) {
  console.log(machine);
}

function handleFileUpload(event) {
  console.log(event);
  const Data = new FormData();
  Data.append("file", event.target.files[0]);
  const fileName = event.target.files[0].name;

  const videoElement = document.createElement("video");
  videoElement.src = URL.createObjectURL(event.target.files[0]);

  videoElement.addEventListener("loadedmetadata", function () {
    const duration = videoElement.duration;
    URL.revokeObjectURL(videoElement.src);
    apiPostUploadVideo(
      Data,
      {
        name: fileName,
      },
      duration
    );
    console.log(duration);
  });
}

//拖拽开始的事件
const onStart = (e) => {
  console.log("开始拖拽", e.oldIndex);
  oldIndex.value = e.oldIndex;
  GhostingItem.value = homeList.value[e.oldIndex].name;
};

//拖拽结束的事件
const onEnd = (e) => {
  console.log("结束拖拽", e.newIndex, homeList.value);
  newIndex.value = e.newIndex;
  GhostingItem.value = "";
  if (newIndex.value !== oldIndex.value) {
    isListChange.value = true;
  }
};

function clickStandbyNewVideo() {
  fileInput.value.click();
}

function clickHomeBannerSetting(banner) {
  if (activeHomeAction.value === banner) {
    setTimeout(() => {
      activeHomeAction.value = null;
    }, 100);
  } else {
    activeHomeAction.value = banner;
  }
}

function clickStandbyBannerSetting(banner) {
  if (activeStandbyAction.value === banner) {
    activeStandbyAction.value = null;
  } else {
    activeStandbyAction.value = banner;
  }
}

function clickOpenRemovedShelves(element) {
  removedShelvesToggle.value = true;
  temporaryInformation.value = element;
  activeHomeAction.value = null;
  activeStandbyAction.value = null;
}

function clickRemovedShelves() {
  clickHomeRemove(temporaryInformation.value);
  clickStandbyRemove(temporaryInformation.value);
  temporaryInformation.value = {};
  removedShelvesToggle.value = false;
}

function clickHomeSetting(banner) {
  activeHomeAction.value = null;
  settingToggle.value = true;
  dialogInfo.value = banner;
  dialogInfo.value.type = "home";
  console.log(dialogInfo.value);
}

async function clickHomeRemove(banner) {
  activeHomeAction.value = null;
  activeStandbyAction.value = null;

  homeList.value = homeList.value.filter(
    (item) => item.info_name !== banner.info_name
  );
  if(banner.play_type === "info") {
    try {
      const response = await postInformationPage({
        info_name: banner.info_name,
      });
      console.log(response.data);
      homeRemoveList.value = [
        ...homeRemoveList.value,
        {
          info_name: response.data.info_name,
          small_image: response.data.small_image,
          rank: response.data.rank,
          play_times: response.data.play_times,
        },
      ];
    } catch (error) {
      console.error(error);
    }
  } else if (banner.play_type === "members") {
    try {
        const response = await postMembersInfoPage({
          info_name: banner.info_name,
        });
        console.log(response.data);
        homeRemoveList.value = [
          ...homeRemoveList.value,
          {
            info_name: response.data.info_name,
            small_image: response.data.small_image,
            standby_rank: response.data.standby_rank,
            play_type: response.data.play_type,
            play_times_standby: response.data.play_times_standby,
          },
        ];
      } catch (error) {
        console.error(error);
      }
  }
}

async function clickRecover(banner) {
  activeHomeAction.value = null;
  activeStandbyAction.value = null;

  homeRemoveList.value = homeRemoveList.value.filter(
    (item) => item.info_name !== banner.info_name
  );
  standbyRemoveList.value = standbyRemoveList.value.filter(
    (item) => item.info_name !== banner.info_name
  );
  if (banner.play_type === "video") {
    standbyList.value = [...standbyList.value, banner];
  } else {
    try {
      const response = await postInformationPage({
        info_name: banner.info_name,
      });
      console.log(response.data);
      homeList.value = [
        ...homeList.value,
        {
          info_name: response.data.info_name,
          small_image: response.data.small_image,
          rank: response.data.rank,
          play_times: response.data.play_times,
        },
      ];
      standbyList.value = [
        ...standbyList.value,
        {
          info_name: response.data.info_name,
          small_image: response.data.small_image,
          standby_rank: response.data.standby_rank,
          play_type: response.data.play_type,
          play_times_standby: response.data.play_times_standby,
        },
      ];
    } catch (error) {
      console.error(error);
    }
  }
}

function clickStandbySetting(banner) {
  activeStandbyAction.value = null;
  settingToggle.value = true;
  dialogInfo.value = banner;
  dialogInfo.value.type = "standby";
  console.log(dialogInfo.value);
}

async function clickStandbyRemove(banner) {
  console.log(banner);
  activeHomeAction.value = null;
  activeStandbyAction.value = null;

  standbyList.value = standbyList.value.filter(
    (item) => item.info_name !== banner.info_name
  );

  if (banner.play_type === "video") {
    standbyRemoveList.value = [...standbyRemoveList.value, banner];
  } else {
    if(banner.play_type === "info") {
      try {
        const response = await postInformationPage({
          info_name: banner.info_name,
        });
        console.log(response.data);
        standbyRemoveList.value = [
          ...standbyRemoveList.value,
          {
            info_name: response.data.info_name,
            small_image: response.data.small_image,
            standby_rank: response.data.standby_rank,
            play_type: response.data.play_type,
            play_times_standby: response.data.play_times_standby,
          },
        ];
      } catch (error) {
        console.error(error);
      }
    } else if (banner.play_type === "members") {
      try {
        const response = await postMembersInfoPage({
          info_name: banner.info_name,
        });
        console.log(response.data);
        standbyRemoveList.value = [
          ...standbyRemoveList.value,
          {
            info_name: response.data.info_name,
            small_image: response.data.small_image,
            standby_rank: response.data.standby_rank,
            play_type: response.data.play_type,
            play_times_standby: response.data.play_times_standby,
          },
        ];
      } catch (error) {
        console.error(error);
      }
    }
  }
}

function clickActionCancel() {
  settingToggle.value = false;
}

function clickActionSave(value) {
  console.log(value);
  if (value.type === "home") {
    value.play_times = parseInt(dialogInput.value.value);
  } else if (value.type === "standby") {
    value.play_times_standby = parseInt(dialogInput.value.value);
  }
  settingToggle.value = false;
}

function save() {
  standbyRemoveList.value.forEach((e) => {
    if (e.play_type === "video") {
      if (!e.is_new) {
        apiPostSaveVideoInfo2db(
          e.info_name,
          e.small_image.url,
          e.standby_rank,
          e.play_times_standby,
          2
        );
      }
    } else if (e.play_type === "info") {
      apiPostInformationPage(e.info_name);
    } else if (e.play_type === "members") {
      apiPostMembersInfoPage(e.info_name)
    }
  });
  standbyList.value.forEach((standby, index) => {
    standby.standby_rank = index;
    standby.play_times = 0;
    standby.rank = 0;
    homeList.value.forEach((home, index) => {
      home.rank = index;

      if (home.info_name === standby.info_name) {
        standby.play_times = home.play_times;
        standby.rank = home.rank;
      }
    });
    console.log(standby);
    if (standby.is_new) {
      apiPostSaveVideoInfo2db(
        standby.info_name,
        standby.small_image.url,
        standby.standby_rank,
        standby.play_times_standby,
        0
      );
      delete standby.is_new;
    }
  });
  apiPostChangePlayRank(standbyList.value);
  // apiPostChangeStandbyPlayRank(standbyList.value)
  toast.add({
    severity: "success",
    detail: "儲存成功",
    life: 10000,
  });
}

onClickOutside(actionHome, () => {
  activeHomeAction.value = null;
});
onClickOutside(actionStandby, () => {
  activeStandbyAction.value = null;
});

onMounted(() => {
  apiGetListPlayInfo();
  apiGetListStandbyPlayInfo();
});
</script>
<template>
  <section class="banner-manage">
    <Dialog
      :contentStyle="{
        width: '400px',
        height: '265px',
        top: '30vh',
      }"
      @closeModal="emitCloseDialog"
      v-if="settingToggle"
    >
      <div class="dialog-header">
        <div class="dialog-action">設定秒數</div>
        <div>{{ dialogInfo.info_name }}</div>
      </div>
      <div class="dialog-content">
        <input
          type="number"
          ref="dialogInput"
          :value="dialogInfo.play_times || dialogInfo.play_times_standby"
          min="0"
        />
        秒
      </div>
      <div class="dialog-footer">
        <button
          class="btn-light w-[96px] mr-[10px]"
          type="button"
          @click="clickActionCancel"
        >
          取消
        </button>
        <button
          class="btn-mix w-[96px]"
          type="button"
          @click="clickActionSave(dialogInfo)"
        >
          儲存
        </button>
      </div>
    </Dialog>
    <Dialog
      :contentStyle="{
        width: '400px',
        height: '192px',
        top: '30vh',
      }"
      @closeModal="emitCloseDialogRemovedShelves"
      v-if="removedShelvesToggle"
    >
      <div class="dialog-header text-lg">
        點擊確認後，消息將同時從主頁與待機畫面下架。
      </div>
      <div class="dialog-footer mt-[-10px]">
        <button
          class="btn-light w-[96px]"
          type="button"
          @click="emitCloseDialogRemovedShelves"
        >
          取消
        </button>
        <button
          class="btn-mix w-[96px] ml-[15px]"
          type="button"
          @click="clickRemovedShelves"
        >
          確認
        </button>
      </div>
    </Dialog>
    <div class="flex items-center h-[40px]">
      <div class="subject mr-[20px]">輪播管理</div>
      <!-- <Select
        class="w-[250px] text-start"
        :list="['1樓機台', '3樓機台']"
        :dropArrowColor="'#71AFB6'"
        :optionWidth="'250px'"
        @getSelectValue="emitGetMachine"
      /> -->
    </div>

    <div class="card">
      <div class="card-wrapper">
        <div class="header">
          <div class="title">主頁輪播設定</div>
        </div>
        <div class="content">
          <draggable
            :list="homeList"
            ghost-class="ghost"
            chosen-class="chosen-class"
            animation="100"
            @start="onStart"
            @end="onEnd"
            itemKey="bannerHome"
            ref="actionHome"
          >
            <template #item="{ element }">
              <div class="drag-wrapper">
                <div class="drag-header">
                  <div class="drag-icon">
                    <SVGDrag
                      :color="
                        GhostingItem === element.info_name
                          ? '#FFFFFF'
                          : '#71AFB6'
                      "
                    />
                  </div>
                  <div class="text-end w-[50%]">
                    <button
                      class="action"
                      type="button"
                      @click="clickHomeBannerSetting(element)"
                    >
                      <SVGAction
                        :color="
                          GhostingItem === element.info_name
                            ? '#FFFFFF'
                            : '#71AFB6'
                        "
                      />
                    </button>
                    <ul
                      class="setting_action"
                      v-if="activeHomeAction === element"
                    >
                      <li>
                        <img :src="editPen" class="ml-[15px]" alt="" />
                        <button
                          type="button"
                          @click="clickHomeSetting(element)"
                        >
                          編輯秒數
                        </button>
                      </li>
                      <li>
                        <img :src="minusRemove" class="ml-[15px]" alt="" />
                        <button
                          type="button"
                          @click="clickOpenRemovedShelves(element)"
                        >
                          輪播下架
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
                <div class="drag-content">
                  <img :src="element.small_image.url" alt="" />
                  <div class="title">
                    {{ element.info_name }}
                  </div>
                  <div class="banner-set">
                    播放時間：<span style="color: #71afb6">{{
                      element.play_times || 5
                    }}</span>
                    秒
                  </div>
                </div>
              </div>
            </template>
          </draggable>
          <div v-for="element in homeRemoveList">
            <div class="drag-wrapper bg-remove">
              <div class="drag-header">
                <div class="drag-icon flex">
                  <img :src="minusRemove" class="mr-[5px]" alt="" />
                  待下架
                </div>
                <div class="text-end w-[50%]">
                  <button
                    class="action"
                    type="button"
                    @click="clickHomeBannerSetting(element)"
                  >
                    <SVGAction
                      :color="
                        GhostingItem === element.info_name
                          ? '#FFFFFF'
                          : '#71AFB6'
                      "
                    />
                  </button>
                  <ul
                    class="setting_action"
                    v-if="activeHomeAction === element"
                  >
                    <li style="opacity: 0.5">
                      <img :src="editPen" class="ml-[15px]" alt="" />
                      <button
                        type="button"
                        @click="clickHomeSetting(element)"
                        disabled
                      >
                        編輯秒數
                      </button>
                    </li>
                    <li>
                      <SVGPlusM class="ml-[15px]" :color="'#575757'" />
                      <button type="button" @click="clickRecover(element)">
                        恢復上架
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
              <div class="drag-content">
                <img :src="element.small_image.url" alt="" />
                <div class="title">
                  {{ element.info_name }}
                </div>
                <div class="banner-set">
                  播放時間：<span style="color: #71afb6">{{
                    element.play_times || 5
                  }}</span>
                  秒
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-wrapper">
        <div class="header justify-between">
          <div class="flex">
            <div class="title">待機畫面輪播設定</div>
            <div class="flex items-center h-[40px]">
              影片會在完成儲存的隔日上傳到機台進行顯示
            </div>
          </div>
          <input
            type="file"
            ref="fileInput"
            accept=".mp4"
            @change="handleFileUpload"
            style="display: none"
          />
          <button
            type="button"
            class="btn-light w-[160px]"
            @click="clickStandbyNewVideo"
            :disabled="!standbyList[0].small_image.url"
          >
            <SVGPlus class="mr-[10px]" :color="'#71AFB6'" />
            <div>新增影片</div>
          </button>
        </div>
        <div class="content">
          <draggable
            :list="standbyList"
            ghost-class="ghost"
            chosen-class="chosen-class"
            animation="100"
            @start="onStart"
            @end="onEnd"
            itemKey="bannerStandby"
            ref="actionStandby"
          >
            <template #item="{ element }">
              <div class="drag-wrapper">
                <div class="drag-header">
                  <div class="drag-icon">
                    <SVGDrag
                      :color="
                        GhostingItem === element.info_name
                          ? '#FFFFFF'
                          : '#71AFB6'
                      "
                    />
                  </div>
                  <div class="text-end w-[50%]">
                    <button
                      class="action"
                      type="button"
                      @click="clickStandbyBannerSetting(element)"
                    >
                      <SVGAction
                        :color="
                          GhostingItem === element.info_name
                            ? '#FFFFFF'
                            : '#71AFB6'
                        "
                      />
                    </button>
                    <ul
                      class="setting_action"
                      :style="{
                        height: element.play_type === 'video' ? '40px' : '80px',
                        marginBottom:
                          element.play_type === 'video' ? '-40px' : '-80px',
                      }"
                      v-if="activeStandbyAction === element"
                    >
                      <li v-if="element.play_type === 'info' || element.play_type === 'members'">
                        <img :src="editPen" class="ml-[15px]" alt="" />
                        <button
                          type="button"
                          @click="clickStandbySetting(element)"
                        >
                          編輯秒數
                        </button>
                      </li>
                      <li>
                        <img :src="minusRemove" class="ml-[15px]" alt="" />
                        <button
                          type="button"
                          @click="clickOpenRemovedShelves(element)"
                          v-if="element.play_type === 'info' || element.play_type === 'members'"
                        >
                          輪播下架
                        </button>
                        <button
                          type="button"
                          @click="clickStandbyRemove(element)"
                          v-if="element.play_type === 'video'"
                        >
                          輪播下架
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
                <div class="drag-content">
                  <img
                    :src="element.small_image.url"
                    alt=""
                    v-if="element.play_type === 'info' || element.play_type === 'members'"
                  />
                  <div class="video" v-if="element.play_type === 'video'">
                    <div
                      class="video-uploading-replace"
                      v-if="!element.small_image.url"
                    >
                      <div
                        class="animation-loading-min-cyan mr-[auto] ml-[auto]"
                      ></div>
                      <div class="mt-[10px]">影片上傳中</div>
                    </div>
                    <video v-if="element.small_image.url">
                      <source :src="element.small_image.url" />
                    </video>
                    <img
                      :src="videoPlay"
                      alt=""
                      v-if="element.small_image.url"
                    />
                  </div>
                  <div class="title">
                    {{ element.info_name }}
                  </div>
                  <div class="banner-set">
                    播放時間：<span style="color: #71afb6">{{
                      element.play_times_standby || 5
                    }}</span>
                    秒
                  </div>
                </div>
              </div>
            </template>
          </draggable>
          <div v-for="element in standbyRemoveList">
            <div class="drag-wrapper bg-remove">
              <div class="drag-header">
                <div class="drag-icon flex">
                  <img :src="minusRemove" class="mr-[5px]" alt="" />
                  待下架
                </div>
                <div class="text-end w-[50%]">
                  <button
                    class="action"
                    type="button"
                    @click="clickStandbyBannerSetting(element)"
                  >
                    <SVGAction
                      :color="
                        GhostingItem === element.info_name
                          ? '#FFFFFF'
                          : '#71AFB6'
                      "
                    />
                  </button>
                  <ul
                    class="setting_action"
                    :style="{
                      height: element.play_type === 'video' ? '40px' : '80px',
                      marginBottom:
                        element.play_type === 'video' ? '-40px' : '-80px',
                    }"
                    v-if="activeStandbyAction === element"
                  >
                    <li
                      style="opacity: 0.5"
                      v-if="element.play_type === 'info'"
                    >
                      <img :src="editPen" class="ml-[15px]" alt="" />
                      <button
                        type="button"
                        @click="clickStandbySetting(element)"
                        disabled
                      >
                        編輯秒數
                      </button>
                    </li>
                    <li>
                      <SVGPlusM class="ml-[15px]" :color="'#575757'" />
                      <button type="button" @click="clickRecover(element)">
                        恢復上架
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
              <div class="drag-content">
                <img
                  :src="element.small_image.url"
                  alt=""
                  v-if="element.play_type === 'info' || element.play_type === 'members'"
                />
                <div class="video" v-if="element.play_type === 'video'">
                  <video :src="element.small_image.url"></video>
                  <img :src="videoPlay" alt="" v-if="element.small_image.url" />
                </div>
                <div class="title">
                  {{ element.info_name }}
                </div>
                <div class="banner-set">
                  播放時間：<span style="color: #71afb6">{{
                    element.play_times_standby || 5
                  }}</span>
                  秒
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer">
      <button class="btn-mix w-[124px]" type="button" @click="save" :disabled="!standbyList[0].small_image.url">
        <img :src="camera" alt="" />
        <div>儲存</div>
      </button>
    </div>
  </section>
</template>
<style lang="scss" scoped>
.dialog-header {
  padding: 20px;
  color: #575757;
  .dialog-action {
    color: #71afb6;
    font-size: 18px;
    width: 335px;
    height: 40px;
    border-radius: 10px;
    margin-left: 2px;
  }
}
.dialog-content {
  padding-right: 20px;
  padding-left: 20px;
  input {
    width: 335px;
    height: 40px;
    border-radius: 10px;
    border: 1px solid #c4c4c4;
    text-align: center;
  }
}
.dialog-footer {
  padding-top: 20px;
  padding-right: 20px;
  padding-left: 20px;
  display: flex;
  justify-content: end;
  button {
    border-radius: 5px;
  }
}
.header {
  display: flex;
  .title {
    display: flex;
    align-items: center;
    height: 40px;
    font-size: 18px;
    color: #71afb6;
    margin-bottom: 15px;
    margin-right: 25px;
  }
}
.content {
  overflow-x: auto;
  white-space: nowrap;
  display: flex;
  .ghost {
    background: linear-gradient(to right, #b4dbdf 0%, #71aeb6 100%) !important;

    .title {
      color: #ffffff !important;
    }
  }

  .chosen-class {
    opacity: 0.7;
  }

  .drag-wrapper {
    width: 240px;
    height: 240px;
    display: inline-block;
    margin-right: 20px;
    margin-bottom: 20px;
    background-color: #eaf3f4;
    border-radius: 10px;
    &.bg-remove {
      background-color: #f0f0f0 !important;
    }

    .drag-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 40px;
      padding-left: 10px;
      padding-right: 10px;

      .drag-icon {
        cursor: url("../assets/cursor/move_black.png"), move;
        color: black;
      }
      .action {
        position: relative;
        z-index: 19;
        height: 30px;
        width: 100%;
        display: flex;
        justify-content: end;
      }
      .setting_action {
        position: relative;
        z-index: 20;
        width: 150px;
        height: 80px;
        margin-bottom: -80px;
        margin-left: -20px;
        box-shadow: 0px 0px 10px 0px #0000000d;
        background-color: #ffffff;
        border-radius: 15px;
        overflow: hidden;
        li {
          display: flex;
          align-items: center;
          height: 40px;
          font-size: 18px;
          button {
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
          }
          &:hover {
            background-color: #eaf3f4;
          }
        }
      }
    }

    .drag-content {
      overflow: hidden;
      transition: max-height 0.5s;
      .title {
        width: calc(100% - 20px);
        height: 40px;
        line-height: 20px;
        margin-right: 10px;
        margin-left: 10px;
        display: block;
        color: #71afb6;
      }
      .banner-set {
        font-weight: 500;
        font-size: 12px;
        color: #333333;
        margin-right: 10px;
        margin-left: 10px;
      }
      img {
        width: calc(100% - 20px);
        height: 123.75px;
        margin-right: 10px;
        margin-left: 10px;
        margin-bottom: 10px;
      }
      .video {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 123.75px;
        margin-right: 10px;
        margin-left: 10px;
        margin-bottom: 10px;
        background-color: #ffffff;
        overflow: hidden;
        .video-uploading-replace {
          text-align: center;
          font-size: 14px;
          color: #71afb6;
        }
        video {
          margin-right: -40px;
        }
        img {
          width: 28px;
          height: 28px;
          margin: 0;
          margin-right: 12px;
          margin-top: calc(50% - 28px);
          margin-bottom: 12px;
        }
      }
    }
  }
}
.footer {
  display: flex;
  justify-content: end;
  margin-top: 20px;
  margin-right: 30px;
  margin-left: 30px;
  margin-bottom: 30px;
}
</style>
