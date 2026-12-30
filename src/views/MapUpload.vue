<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { onClickOutside } from "@vueuse/core";
import { useToast } from "primevue/usetoast";

import UploadOption from "../components/ListOption/UploadOption.vue";
import Select from "../components/Select.vue";
import Dialog from "../components/Dialog/Dialog.vue";
import DialogImage from "../components/Dialog/DialogImage.vue";

import camera from "../assets/camera.svg";
import magnifier from "../assets/magnifier.svg";
import illustrate from "../assets/illustrate.svg";
import arrowLeft from "../assets/arrowLeft.svg";
import arrowRight from "../assets/arrowRight.svg";
import exampleTrue_1 from "../assets/exampleTrue_1.png";
import exampleTrue_2 from "../assets/exampleTrue_2.png";
import exampleFalse_1 from "../assets/exampleFalse_1.png";
import exampleFalse_2 from "../assets/exampleFalse_2.png";
import curveLeftDown from "../assets/curveLeftDown.png";

import {
  getGetMaps,
  postUploadMap,
  postGetTempMap,
  postTestColorRegion,
  postUploadNTestIcon,
  getGetRegionParameter,
  postConfirmUpload,
  getProcessMaps,
  getProcessState,
  postDeleteTempMap,
  postDeleteTempIcon,
} from "../api/apiApp";

const router = useRouter();
const toast = useToast();

const isDataGenerating = ref(false); // 資料正在生成中

const isMapPreviewing = ref(false); // 機台地圖正在被預覽 (彈窗)
const activePreviewMap = ref(null); // 正在被預覽的機台地圖

const isSaveCheckOpen = ref(false); // 地圖上傳的彈窗被打開

const isAllInputHaveValue = ref(false); // 所有地圖上傳輸入框都有值

const isColorPreviewOpen = ref(false); // 色彩確認預覽被打開

const activePreviewColorTarget = ref(""); // 色彩確認正在被預覽的目標
const activePreviewColorFloor = ref("B1"); // 色彩確認正在被預覽的樓層
const activePreviewColorColor = ref(""); // 色彩確認正在被預覽的顏色
const activePreviewColorMap = ref(""); // 色彩確認正在顯示的地圖
const activePreviewColorDialogMap = ref(""); // 色彩確認預覽彈窗正在顯示的地圖
const activePreviewColorDialogGenerateMap = ref(""); // 色彩確認預覽彈窗正在顯示的生成地圖

const mapInputList = ref([
  {
    floor: "B1",
    hasValue: false,
  },
  {
    floor: "1F",
    hasValue: false,
  },
  {
    floor: "2F",
    hasValue: false,
  },
  {
    floor: "3F",
    hasValue: false,
  },
  {
    floor: "4F",
    hasValue: false,
  },
]);

const iconList = ref([
  {
    target: "電梯",
    name: "lift",
    icon: "",
  },
  {
    target: "手扶梯",
    name: "elevator",
    icon: "",
  },
  {
    target: "提款機",
    name: "ATM",
    icon: "",
  },
  {
    target: "哺乳室",
    name: "lactation",
    icon: "",
  },
  {
    target: "男生廁所",
    name: "man",
    icon: "",
  },
  {
    target: "女生廁所",
    name: "women",
    icon: "",
  },
  {
    target: "殘障廁所",
    name: "disable",
    icon: "",
  },
]);

const isMapUploading = ref(false); // 地圖正在上傳中

const isPageIcon = ref(false); // 當前頁面是色彩與Icon調整

const activeMaps = ref([]); // 目前地圖 | 地圖上傳

const fileInputs = ref([]); // 儲存多個 input type:color 元素

const toggleExplain = ref(false); // 說明開關
const illustrateMapUpload = ref(null); // 說明元素

const willSaveAll = ref(false); // 將儲存所有資料

const colorAdjustList = ref([
  {
    target: "道路",
    color: "#FFFFFF",
  },
  {
    target: "品牌商家",
    color: "#FFFFFF",
  },
  {
    target: "主題餐廳",
    color: "#FFFFFF",
  },
  {
    target: "禁止行走",
    color: "#FFFFFF",
  },
  {
    target: "其他",
    color: "#FFFFFF",
  },
]);

// Hex to RGB
const convertToRGB = (hex) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r}, ${g}, ${b}`;
};

async function apiGetGetMaps() {
  try {
    const response = await getGetMaps();
    activeMaps.value = response.data;
  } catch (error) {
    console.error(error);
  }
}

async function apiPostUploadMap(image, floor) {
  const Data = new FormData();
  Data.append("base64_img", image);
  try {
    const response = await postUploadMap(Data, {
      floor: floor,
    });
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostGetTempMap(floor, isDialog) {
  try {
    const response = await postGetTempMap({
      floor: floor,
    });
    if (isDialog) {
      activePreviewColorDialogMap.value = response.data;
    } else {
      activePreviewColorMap.value = response.data;
    }
  } catch (error) {
    console.error(error);
  }
}

async function apiPostTestColorRegion(floor, color_code, reg_name) {
  try {
    const response = await postTestColorRegion({
      floor: floor,
      color_code: color_code,
      reg_name: reg_name,
    });
    activePreviewColorDialogGenerateMap.value = response.data;
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostUploadNTestIcon(image, icon_name, target) {
  const Data = new FormData();
  Data.append("base64_img", image);
  try {
    const response = await postUploadNTestIcon(Data, {
      icon_name: icon_name,
    });
    if (response.data === "success") {
      target.required = false;
    } else {
      target.required = true;
    }
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error(error);
  }
}

async function apiGetGetRegionParameter() {
  try {
    const response = await getGetRegionParameter();
    colorAdjustList.value.forEach((e) => {
      e.color = response.data[e.target];
    });
  } catch (error) {
    console.error(error);
  }
}

async function apiPostConfirmUpload(body, only_map) {
  try {
    const response = await postConfirmUpload(body, {
      only_map: only_map,
    });
    console.log(response.data);
    apiGetProcessMaps();
    isDataGenerating.value = true
    isPageIcon.value = false
    // 展示模式：假後端幾秒就生成完，過一下再查一次狀態，不用重新整理
    if (import.meta.env.VITE_DEMO === "true") {
      setTimeout(() => {
        apiGetProcessState();
        apiGetGetMaps();
      }, 3000);
    }
  } catch (error) {
    console.error(error);
  }
}

async function apiGetProcessMaps() {
  try {
    const response = await getProcessMaps();
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

async function apiGetProcessState() {
  try {
    const response = await getProcessState();
    // 如果 response.data === false => 進入 loading 並在30s後打這支API
    if (!response.data) {
      isDataGenerating.value = true;
      setTimeout(() => {
        apiGetProcessState();
      }, 30000);
    } else {
      isDataGenerating.value = false;
    }
  } catch (error) {
    console.error(error);
  }
}

async function apiPostDeleteTempMap(floor) {
  try {
    const response = await postDeleteTempMap({
      floor: floor,
    });
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostDeleteTempIcon(icon_name) {
  try {
    const response = await postDeleteTempIcon({
      icon_name: icon_name,
    });
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

function closeExplain() {
  toggleExplain.value = false;
}

function emitUploadMap(file, item) {
  console.log(file, item);
  if (file) {
    item.hasValue = true;
    const reader = new FileReader();
    reader.onload = (e) => {
      apiPostUploadMap(e.target.result, item.floor);
    };
    reader.readAsDataURL(file);
  } else {
    apiPostDeleteTempMap(item.floor);
    item.hasValue = false;
  }
  let allTrue = true;
  mapInputList.value.forEach((e) => {
    if (e.hasValue === false) {
      allTrue = false;
    }
  });
  isAllInputHaveValue.value = allTrue;
}

function emitCloseModal() {
  isSaveCheckOpen.value = false;
}

function emitClosePreview() {
  isColorPreviewOpen.value = false;
  activePreviewColorDialogGenerateMap.value = "";
}

function emitGetActiveSelect(e) {
  activePreviewColorFloor.value = e;
  apiPostGetTempMap(e);
}

function emitGetUploadIcon(file, item) {
  if (file) {
    item.file = file.name;
    const reader = new FileReader();
    reader.onload = (e) => {
      apiPostUploadNTestIcon(e.target.result, item.name, item);
    };
    reader.readAsDataURL(file);
  } else {
    apiPostDeleteTempIcon(item.name);
  }
}

function emitDeleteFile(item) {
  item.required = false;
  item.file = "";
}

function handleShowExplain() {
  toggleExplain.value = true
}

function handleCloseExplain() {
  toggleExplain.value = false
}

function clickCloseMapPreview() {
  isMapPreviewing.value = false;
  activePreviewMap.value = null;
}

function clickFloorSelect(floor) {
  // 點擊預覽的頁籤樓層
  console.log(floor);
  const findPreviousFloor = () => {
    const currentIndex = activeMaps.value.findIndex(
      (e) => e.floor === activePreviewColorFloor.value
    );
    if (currentIndex > 0) {
      activePreviewColorFloor.value = activeMaps.value[currentIndex - 1].floor;
    }
  };

  const findNextFloor = () => {
    const currentIndex = activeMaps.value.findIndex(
      (e) => e.floor === activePreviewColorFloor.value
    );
    if (currentIndex < activeMaps.value.length - 1) {
      activePreviewColorFloor.value = activeMaps.value[currentIndex + 1].floor;
    }
  };

  if (floor === "pre") {
    findPreviousFloor();
  } else if (floor === "next") {
    findNextFloor();
  } else {
    activePreviewColorFloor.value = floor;
  }
  activePreviewColorDialogGenerateMap.value = "";
  apiPostGetTempMap(activePreviewColorFloor.value, true);
  const reg_name =
    activePreviewColorTarget.value === "道路"
      ? "road"
      : activePreviewColorTarget.value === "品牌商家"
      ? "merchant"
      : activePreviewColorTarget.value === "主題餐廳"
      ? "restaurant"
      : activePreviewColorTarget.value === "禁止行走"
      ? "forbidden"
      : activePreviewColorTarget.value === "其他"
      ? "other"
      : "";
  apiPostTestColorRegion(
    activePreviewColorFloor.value,
    activePreviewColorColor.value,
    reg_name
  );
}

function clickPreviewActiveMap(map) {
  // 查看目前機台地圖 (放大版)
  isMapPreviewing.value = true;
  activePreviewMap.value = map.image;
  console.log(map);
}

function clickGoIconAdjust() {
  isPageIcon.value = true;
}

function clickGoMapUpload() {
  isPageIcon.value = false;
}

function clickColorInput(index) {
  fileInputs.value[index].click();
}

function clickPreviewColorAdjust(item) {
  console.log(item);
  activePreviewColorTarget.value = item.target;
  const reg_name =
    activePreviewColorTarget.value === "道路"
      ? "road"
      : activePreviewColorTarget.value === "品牌商家"
      ? "merchant"
      : activePreviewColorTarget.value === "主題餐廳"
      ? "restaurant"
      : activePreviewColorTarget.value === "禁止行走"
      ? "forbidden"
      : activePreviewColorTarget.value === "其他"
      ? "other"
      : "";
  activePreviewColorColor.value = item.color;
  isColorPreviewOpen.value = true;
  apiPostGetTempMap(activePreviewColorFloor.value, true);
  apiPostTestColorRegion(
    activePreviewColorFloor.value,
    activePreviewColorColor.value,
    reg_name
  );
}

function clickSaveMap() {
  isMapUploading.value = true;
  apiPostConfirmUpload({}, true); // true: 只傳遞上傳的地圖
  isMapUploading.value = false;
  isSaveCheckOpen.value = false;
}

function clickSaveAll() {
  isSaveCheckOpen.value = true;
  willSaveAll.value = true;
}

function clickUploadAll() {
  isSaveCheckOpen.value = false;
  isPageIcon.value = false;
  const Data = {
    道路: "",
    品牌商家: "",
    主題餐廳: "",
    禁止行走: "",
    其他: "",
  };
  colorAdjustList.value.forEach((e) => {
    Data[e.target] = e.color;
  });
  apiPostConfirmUpload(Data, false);
}

function handleColorChange(event, index) {
  console.log(event.target.value, index);
  colorAdjustList.value[index].color = event.target.value;
}

onClickOutside(illustrateMapUpload, () => closeExplain());

onMounted(() => {
  apiGetProcessState();
  apiGetGetMaps();
  apiPostGetTempMap("B1");
  apiGetGetRegionParameter();
});
</script>

<template>
  <section class="map-guide">
    <div class="loading-mask" v-if="isDataGenerating">
      <div>
        <div class="animation-loading-normal mr-[auto] ml-[auto]"></div>
        <div class="mt-[15px]">路線生成中請稍後</div>
      </div>
    </div>
    <DialogImage
      :contentStyle="{
        top: '20vh',
      }"
      :maskBorderRadius="'0'"
      v-if="isMapPreviewing"
    >
      <div class="w-[100%] flex justify-center items-center">
        <div class="dialog-map-wrapper">
          <div class="w-[1024px] flex justify-end">
            <button
              class="dialog-close"
              type="button"
              @click="clickCloseMapPreview"
            >
              關閉
            </button>
          </div>
          <img class="w-[1024px]" :src="activePreviewMap" alt="" />
        </div>
      </div>
    </DialogImage>
    <Dialog
      :contentStyle="{
        width: '400px',
        height: isMapUploading ? '166px' : '208px',
        top: '30vh',
      }"
      :hasCross="!isPageIcon"
      @closeModal="emitCloseModal"
      v-if="isSaveCheckOpen"
    >
      <div class="dialog-header" v-if="!isMapUploading">
        儲存後將會覆蓋現有的地圖，是否確定儲存？
      </div>
      <div class="dialog-header" v-if="isMapUploading">
        儲存中，請勿重整或關閉瀏覽器
      </div>
      <div class="dialog-detail" v-if="!isMapUploading">
        <span class="mr-[10px]" style="color: #71afb6">提示</span
        ><span v-if="!willSaveAll"
          >如果地圖的顏色或圖標大小有任何變動，請上傳所有樓層的更新後地圖，並進行相應的色彩和圖標調整。</span
        >
        <span v-if="willSaveAll"
          >接下來的影像辨識過程將耗時約十分鐘，在此期間無法進行任何變更操作。</span
        >
      </div>
      <div class="dialog-footer">
        <button
          class="btn-light w-[96px]"
          :style="{
            backgroundColor: isMapUploading ? '#F5F9FA' : '',
            color: isMapUploading ? '#B3D4D8' : '',
          }"
          type="button"
          @click="isSaveCheckOpen = false"
          :disabled="isMapUploading"
        >
          取消
        </button>
        <button
          class="btn-mix w-[96px] ml-[20px]"
          type="button"
          @click="clickSaveMap"
          v-if="!willSaveAll"
        >
          <span v-if="!isMapUploading">儲存</span>
          <span class="animation-loading-min" v-if="isMapUploading"></span>
        </button>
        <button
          class="btn-mix w-[96px] ml-[20px]"
          type="button"
          @click="clickUploadAll"
          v-if="willSaveAll"
        >
          <span>儲存</span>
        </button>
      </div>
    </Dialog>
    <Dialog @closeModal="emitClosePreview" v-if="isColorPreviewOpen">
      <div class="dialog-header mr-[20px] ml-[20px]" style="color: #71afb6">
        區塊預覽-{{ activePreviewColorTarget }}
      </div>
      <div class="dialog-content">
        <div class="origin-map">
          <img :src="activePreviewColorDialogMap + '?m=' + Math.random()" alt="" />
        </div>
        <div class="generate-map">
          <div
            class="no-image-wrapper"
            v-if="
              !activePreviewColorDialogGenerateMap ||
              activePreviewColorDialogGenerateMap === 'error'
            "
          >
            <div
              class="animation-loading-cyan"
              v-if="activePreviewColorDialogGenerateMap !== 'error'"
            ></div>
            <div v-if="activePreviewColorDialogGenerateMap === 'error'">
              <div class="error-header">未偵測到顏色</div>
              <div class="error-info">此樓層未有此顏色，或顏色不正確。</div>
            </div>
          </div>
          <img
            :src="activePreviewColorDialogGenerateMap + '?m=' + Math.random()"
            alt=""
            v-if="activePreviewColorDialogGenerateMap && activePreviewColorDialogGenerateMap !== 'error'"
          />
        </div>
      </div>
      <div class="flex justify-center mt-[20px]">
        <ul class="dialog-pagination">
          <li>
            <button type="button" @click="clickFloorSelect('pre')">
              <img :src="arrowLeft" alt="" />
            </button>
          </li>
          <li v-for="item in activeMaps">
            <button
              :class="{ active_page: activePreviewColorFloor === item.floor }"
              type="button"
              @click="clickFloorSelect(item.floor)"
            >
              {{ item.floor }}
            </button>
          </li>
          <li>
            <button type="button" @click="clickFloorSelect('next')">
              <img :src="arrowRight" alt="" />
            </button>
          </li>
        </ul>
      </div>
    </Dialog>
    <div class="flex items-center justify-between h-[40px] mr-[30px]">
      <div class="subject">地圖指引</div>
    </div>

    <div class="map-upload" v-show="!isPageIcon">
      <div class="card">
        <div class="card-wrapper">
          <div class="header">
            <div class="title">目前機台地圖</div>
          </div>
          <div class="content">
            <ul class="active-maps">
              <li v-for="map in activeMaps">
                <button type="button" @click="clickPreviewActiveMap(map)">
                  <div class="maps-header">
                    <div>{{ map.floor }}</div>
                    <img width="18" :src="magnifier" alt="" />
                  </div>
                  <div class="maps-content">
                    <img :src="map.image + '?m=' + Math.random()" alt="" />
                  </div>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-wrapper">
          <div class="header mb-[20px]">
            <div class="title">地圖上傳</div>
            <button
              class="ml-[10px]"
              type="button"
              ref="illustrateMapUpload"
              @mouseover="handleShowExplain"
              @mouseleave="handleCloseExplain"
            >
              <img :src="illustrate" alt="" />
            </button>
            <div class="explain ml-[10px]" v-show="toggleExplain">
              <span class="triangle"></span>
              <div class="illustrate">
                上傳.jpg、.png、.jpeg格式的圖片，並且圖片的寬度應為2048像素，高度為1120像素。
              </div>
            </div>
          </div>
          <ul class="content-upload">
            <li v-for="item in mapInputList">
              <div class="option w-[20px]">{{ item.floor }}</div>
              <UploadOption
                class="value"
                @getUploadFile="emitUploadMap($event, item)"
              />
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="icon-adjust" v-show="isPageIcon">
      <div class="card">
        <div class="card-wrapper">
          <div class="header">
            <div class="title">色彩確認</div>
            <Select
              class="w-[250px] ml-[20px]"
              :list="['B1', '1F', '2F', '3F', '4F']"
              :dropArrowColor="'#71AFB6'"
              :optionWidth="'250px'"
              @getSelectValue="emitGetActiveSelect"
            />
          </div>
          <div class="content flex h-[280px]">
            <div class="map-wrapper w-[512px]">
              <img :src="activePreviewColorMap + '?m=' + Math.random()" alt="" />
            </div>
            <ul class="color-adjust w-[calc(100%-512px)]">
              <li v-for="(item, index) in colorAdjustList">
                <div class="w-[64px]">{{ item.target }}</div>
                <div class="color-wrapper">
                  <button
                    class="input-color"
                    type="button"
                    @click="clickColorInput(index)"
                  >
                    <input
                      ref="fileInputs"
                      type="color"
                      :value="item.color"
                      @change="handleColorChange($event, index)"
                    />
                    <div
                      class="color-preview w-[30px] h-[30px]"
                      :style="{ backgroundColor: item.color }"
                    ></div>
                    <div class="color-code">{{ convertToRGB(item.color) }}</div>
                  </button>
                  <button
                    class="btn-light w-[96px]"
                    type="button"
                    @click="clickPreviewColorAdjust(item)"
                  >
                    預覽
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-wrapper">
          <div class="header mb-[20px]">
            <div class="title">圖標上傳</div>
            <button
              class="ml-[10px]"
              type="button"
              ref="illustrateMapUpload"
              @mouseover="handleShowExplain"
              @mouseleave="handleCloseExplain"
            >
              <img :src="illustrate" alt="" />
            </button>
            <div class="explain ml-[10px]" v-show="toggleExplain">
              <span class="triangle-white"> </span>
              <div class="illustrate-icon-upload">
                <div>
                  <div>
                    圖標需從100%比例的地圖中擷取。擷取時，應盡量避免受到周圍其他圖標或區域顏色的影響。
                  </div>
                  <div class="flex">
                    <div class="example-wrapper">
                      <div class="example-title">正確範例</div>
                      <div class="example-content">
                        <img :src="exampleTrue_1" alt="" />
                        <img :src="exampleTrue_2" alt="" />
                      </div>
                    </div>
                    <div class="example-wrapper ml-[24px]">
                      <div class="example-title">錯誤範例</div>
                      <div class="example-content">
                        <img :src="exampleFalse_1" alt="" />
                        <img :src="exampleFalse_2" alt="" />
                      </div>
                    </div>
                    <div class="mark">
                      <img :src="curveLeftDown" alt="" />
                    </div>
                    <div class="example-intro">
                      <div>
                        <div>辨識失敗原因</div>
                        <ul>
                          <li>擷取到其他圖標</li>
                          <li>擷取到其他色塊</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ul class="content-upload">
            <li v-for="item in iconList">
              <div class="option flex justify-between w-[100px]">
                <div>{{ item.target }}</div>
                <!-- <div class="preview-wrapper">
                  <img :src="item.icon" alt="">
                </div> -->
              </div>
              <UploadOption
                class="value"
                :required="item.required"
                :previewImage="true"
                :requiredStatus="'圖標規格不符規定，請重新裁切後上傳'"
                :defaultFile="item.file"
                @getUploadFile="emitGetUploadIcon($event, item)"
                @deleteInput="emitDeleteFile(item)"
              />
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer">
      <button
        class="btn-light w-[96px]"
        type="button"
        v-if="!isPageIcon"
        @click="isSaveCheckOpen = true"
      >
        儲存
      </button>
      <button
        class="btn-mix w-[186px] ml-[20px]"
        :style="{ opacity: !isAllInputHaveValue ? '0.4' : '1' }"
        type="button"
        v-if="!isPageIcon"
        @click="clickGoIconAdjust"
        :disabled="!isAllInputHaveValue"
      >
        色彩與Icon調整
      </button>
      <button
        class="btn-light w-[114px]"
        type="button"
        v-if="isPageIcon"
        @click="clickGoMapUpload"
      >
        返回
      </button>
      <button
        class="btn-mix w-[124px] ml-[20px]"
        type="button"
        v-if="isPageIcon"
        @click="clickSaveAll"
      >
        <img :src="camera" alt="" />
        儲存
      </button>
    </div>
  </section>
</template>
<style lang="scss" scoped>
.map-guide {
  .loading-mask {
    position: fixed;
    margin-right: -30px;
    margin-left: -30px;
    margin-top: -48px;
    width: 100%;
    height: 100%;
    background-color: #00000066;
    color: #ffffff;
    font-size: 18px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .dialog-map-wrapper {
    .dialog-close {
      color: #ffffff;
      font-size: 24px;
    }
    img {
      border-radius: 8px;
      border: 2px solid #c4c4c4;
    }
  }
  .dialog-header {
    font-size: 18px;
    font-weight: 400;
    color: #575757;
    margin-top: 20px;
    padding-right: 20px;
    padding-left: 20px;
  }
  .dialog-detail {
    font-size: 12px;
    font-weight: 400;
    color: #8a8a8a;
    margin-top: 10px;
    padding-right: 20px;
    padding-left: 20px;
  }
  .dialog-content {
    padding-right: 40px;
    padding-left: 40px;
    padding-top: 10px;
    .origin-map {
      width: 100%;
      height: 210px;
      img {
        border-radius: 3px;
        border: 0.75px solid #c4c4c4;
      }
    }
    .generate-map {
      margin-top: 20px;
      width: 100%;
      height: 210px;

      .no-image-wrapper {
        width: 100%;
        height: 100%;
        border: 0.75px solid #c4c4c4;
        border-radius: 2px;
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;

        .error-header {
          font-size: 18px;
          color: #575757;
        }
        .error-info {
          font-size: 12px;
          color: #575757;
        }
      }
    }
  }
  .dialog-footer {
    display: flex;
    justify-content: end;
    margin-top: 20px;
    padding-right: 20px;
    padding-left: 20px;
  }
  .dialog-pagination {
    display: flex;
    width: 280px;
    height: 40px;
    li {
      width: 40px;
      height: 40px;
      background-color: #eaf3f4;
      font-size: 18px;
      color: #575757;
      button {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
      }
      .active_page {
        color: #ffffff;
        background-color: #71afb6;
      }
      &:first-of-type {
        border-right: 1px solid #c4c4c4;
        border-radius: 10px 0 0 10px;
      }
      &:last-of-type {
        border-left: 1px solid #c4c4c4;
        border-radius: 0 10px 10px 0;
      }
    }
  }

  .header {
    display: flex;
    align-items: center;
    font-size: 18px;
    height: 27px;
    .title {
      color: #71afb6;
    }
    .explain {
      display: flex;
      align-items: center;
      .triangle {
        position: relative;
        z-index: 1000;
        width: 8px;
        height: 15px;
        background-color: #63a7c8;
        clip-path: polygon(100% 0, 100% 100%, 0 50%);
      }
      .triangle-white {
        position: relative;
        z-index: 1000;
        width: 8px;
        height: 15px;
        background-color: #ffffff;
        clip-path: polygon(100% 0, 100% 100%, 0 50%);
      }
      .illustrate {
        position: relative;
        z-index: 999;
        max-width: 228px;
        min-height: 40px;
        border-radius: 10px;
        background-color: #63a7c8;
        color: #ffffff;
        font-size: 14px;
        padding: 10px;
        user-select: none;
        box-shadow: 0px 0px 10px 0px #00000026;
      }
      .illustrate-icon-upload {
        position: relative;
        z-index: 999;
        max-width: 455px;
        min-height: 40px;
        height: 200px;
        border-radius: 10px;
        background: linear-gradient(
          to bottom,
          #63a7c8 0,
          #63a7c8 30px,
          #ffffff 30px,
          #ffffff 100%
        );
        color: #575757;
        font-size: 18px;
        padding: 20px;
        padding-top: 45px;
        user-select: none;
        box-shadow: 0px 0px 100px 0px #00000026;
        .example-wrapper {
          width: 100px;
          min-height: 70px;
          margin-top: 18px;

          .example-title {
            width: 91px;
            height: 25px;
            border-radius: 6px;
            background-color: #63a7c8;
            color: #ffffff;
            font-size: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .example-content {
            margin-top: 8px;
            width: 91px;
            display: flex;
            img {
              margin-right: 8px;
            }
          }
        }
        .mark {
          display: flex;
          align-items: center;
          margin-top: 18px;
          img {
            width: 32px;
            height: 7px;
          }
        }
        .example-intro {
          display: flex;
          align-items: end;
          word-break: break-word;
          font-size: 10px;
          color: #575757;
          ul {
            list-style-type: disc;
            list-style-position: outside;
            padding-left: 20px;
          }
        }
      }
    }
  }
  .content {
    margin-top: 30px;
    .active-maps {
      display: flex;
      justify-content: space-around;
      li {
        width: calc(100% / 5);
        margin-right: 20px;
        // transition: transform 0.3s;
        &:last-of-type {
          margin-right: 0;
        }
        .maps-header {
          display: flex;
          justify-content: space-between;
          width: 100%;
        }
        .maps-content {
          border: 0.38px solid #c4c4c4;
          border-radius: 2px;
          padding: 0;
          img {
            max-width: 100%;
          }
        }

        // &:hover {
        //   transform: scale(1.1);
        // }
      }
    }
    .map-wrapper {
      img {
        border-radius: 4px;
        border: 1px solid #c4c4c4;
      }
    }
    .color-adjust {
      padding-left: 20px;
      li {
        height: 40px;
        margin-bottom: 15px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        .color-wrapper {
          display: flex;
          align-items: center;
          width: calc(100% - 79px);
          .input-color {
            width: calc(100% - 64px);
            height: 40px;
            border-radius: 10px;
            border: 1px solid #c4c4c4;
            display: flex;
            align-items: center;
            margin-right: 15px;
            input {
              opacity: 0;
              height: 40px;
              width: 0;
            }
            .color-preview {
              border: 1px solid #c4c4c4;
              margin-left: 5px;
              border-radius: 4px;
            }
            .color-code {
              font-size: 18px;
              margin-left: 15px;
            }
          }
        }
      }
    }
  }

  .content-upload {
    li {
      display: flex;
      margin-bottom: 24px;
      .option {
        box-sizing: border-box;
        font-size: 18px;
        color: #575757;
        display: flex;
        align-items: center;
        height: 40px;
        margin-right: 24px;
        .preview-wrapper {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 1px solid #c4c4c4;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          img {
            width: 100%;
          }
        }
      }
      .value {
        width: calc(100%);
      }
      &:last-of-type {
        margin-bottom: 0;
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
}
</style>
