<script setup>
import { onMounted, ref } from "vue";
import { useToast } from "primevue/usetoast";
import draggable from "vuedraggable";

import Dialog from "../components/Dialog/Dialog.vue";
import DialogImage from "../components/Dialog/DialogImage.vue";
import UploadOption from "../components/ListOption/UploadOption.vue";

import SVGPlusM from "../assets/SVGPlusM.vue";
import SVGCross from "../assets/SVGCross.vue";
import SVGDrag from "../assets/SVGDrag.vue";
import eye from "../assets/eye.svg";
import camera from "../assets/camera.svg";
import cross from "../assets/traffic-icon/cross.svg";
import timeTable from "../assets/traffic-icon/timeTable.svg";
import searchIcon18 from "../assets/searchIcon18.svg";

import {
  postUploadCamera,
  postCustomerService,
  postAddCustomerService,
} from "../api/apiApp";

const toast = useToast();

const togglePreview = ref(false); // 控制預覽彈窗
const togglePreviewDialog = ref(false); // 控制預覽彈窗中的彈窗
const previewDialogImage = ref(""); // 預覽彈窗中的彈窗的圖片

/**
 * switchData: 控制資料輸入開關
 * switchDialogImage: 控制彈窗按鈕開關
 * switchImage: 控制圖片上傳開關
 */
const data = ref([
  {
    switchData: true,
    switchDialogImage: false,
    switchImage: false,
    dataTitle: "",
    dataDetail: "",
    dataDialogImageTitle: "",
    dataDialogImage: {
      name: "",
      url: "",
    },
    dataImage: {
      name: "",
      url: "",
    },
  },
]);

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

async function apiPostCustomerService() {
  try {
    const response = await postCustomerService();
    data.value = [];
    response.data.forEach((e) => {
      data.value = [
        ...data.value,
        {
          switchData: e.title ? true : false,
          switchDialogImage: e.content_image.url ? true : false,
          switchImage: e.image.url ? true : false,
          dataTitle: e.title,
          dataDetail: e.content,
          dataDialogImageTitle: e.content_image.buttonText,
          dataDialogImage: {
            name: e.content_image.name,
            url: e.content_image.url,
          },
          dataImage: {
            name: e.image.name,
            url: e.image.url,
          },
          rank: e.rank,
        },
      ];
    });
    data.value = data.value.sort((a, b) => a.rank - b.rank);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostAddCustomerService(body) {
  try {
    const response = await postAddCustomerService(body);
    console.log(response);
  } catch (error) {
    console.error(error);
  }
}

function emitGetDialogImage($event, element) {
  if ($event && $event instanceof File) {
    // File to Image
    element.dataDialogImage = {
      name: $event.name,
      url: "",
    };
    const reader = new FileReader();
    reader.onload = async (e) => {
      element.dataDialogImage.url = await apiPostUploadCamera(e.target.result);
    };
    reader.readAsDataURL($event);
  } else {
    element.dataDialogImage = {
      name: "",
      url: "",
    };
  }
}

function emitGetImage($event, element) {
  if ($event && $event instanceof File) {
    // File to Image
    element.dataImage = {
      name: $event.name,
      url: "",
    };
    const reader = new FileReader();
    reader.onload = async (e) => {
      element.dataImage.url = await apiPostUploadCamera(e.target.result);
    };
    reader.readAsDataURL($event);
  } else {
    element.dataImage = {
      name: "",
      url: "",
    };
  }
}

function emitClosePreview() {
  togglePreview.value = false;
}

function onStart() {}

function onEnd() {}

function clickOpenPreviewDialog(image) {
  togglePreviewDialog.value = true;
  previewDialogImage.value = image.url;
}

function clickClosePreviewDialog() {
  togglePreviewDialog.value = false;
}

function clickRemoveItem(index) {
  data.value.splice(index, 1);
}

function clickRemoveDialogImage(element) {
  element.switchDialogImage = false;
  element.dataDialogImageTitle = ""
  element.dataDialogImage = {
    name: "",
    url: "",
  };
}

function clickNewData() {
  data.value = [
    ...data.value,
    {
      switchData: true,
      switchDialogImage: false,
      switchImage: false,
      dataTitle: "",
      dataDetail: "",
      dataDialogImageTitle: "",
      dataDialogImage: {
        name: "",
        url: "",
      },
      dataImage: {
        name: "",
        url: "",
      },
    },
  ];
}

function clickNewDialogImage(element) {
  element.switchDialogImage = true;
}

function clickNewImage() {
  data.value = [
    ...data.value,
    {
      switchData: false,
      switchDialogImage: false,
      switchImage: true,
      dataTitle: "",
      dataDetail: "",
      dataDialogImageTitle: "",
      dataDialogImage: {
        name: "",
        url: "",
      },
      dataImage: {
        name: "",
        url: "",
      },
    },
  ];
}

function clickPreview() {
  togglePreview.value = true;
}

function clickSave() {
  const uploadData = data.value.map((e, index) => {
    return {
      title: e.dataTitle,
      content: e.dataDetail,
      content_image: {
        buttonText: e.dataDialogImageTitle,
        name: e.dataDialogImage.name,
        url: e.dataDialogImage.url,
      },
      image: e.dataImage,
      rank: index,
    };
  });
  apiPostAddCustomerService(uploadData);
  toast.add({
    severity: "success",
    detail: "儲存成功",
    life: 3000,
  });
}

onMounted(() => {
  apiPostCustomerService();
});
</script>
<template>
  <section class="traffic-info">
    <Dialog
      :infoHeight="'570px'"
      v-if="togglePreview"
      @closeModal="emitClosePreview"
    >
      <div class="dialog">
        <DialogImage :infoHeight="'540px'" v-if="togglePreviewDialog">
          <img
            class="mt-[15px] pr-[5%] pl-[5%]"
            :src="previewDialogImage"
            alt=""
          />
          <div class="dialog-image-footer">
            <button
              class="flex items-center mb-[20px]"
              type="button"
              @click="clickClosePreviewDialog"
            >
              <img class="mr-[10px]" :src="cross" alt="" />
              關閉
            </button>
          </div>
        </DialogImage>
        <div class="dialog-header">
          <div>顧客服務</div>
          <ul>
            <li>B1</li>
            <li>1F</li>
            <li>2F</li>
            <li>3F</li>
            <li>4F</li>
          </ul>
        </div>
        <div class="dialog-content">
          <ul>
            <li v-for="info in data">
              <div class="info-header" v-if="info.switchData">
                {{ info.dataTitle }}
              </div>
              <pre
                class="mt-[5px]"
                v-html="info.dataDetail"
                v-if="info.switchData"
              ></pre>
              <button
                class="dialog_switch"
                type="button"
                @click="clickOpenPreviewDialog(info.dataDialogImage)"
                v-if="info.switchData && info.switchDialogImage"
              >
                <img class="mr-[3px]" :src="searchIcon18" alt="" />
                {{ info.dataDialogImageTitle }}
              </button>
              <img
                :src="info.dataImage.url"
                alt=""
                v-if="info.switchImage && info.dataImage.url"
              />
            </li>
          </ul>
        </div>
      </div>
    </Dialog>
    <div class="flex items-center h-[40px]">
      <div class="subject mr-[20px]">顧客服務</div>
    </div>

    <draggable
      :list="data"
      :handle="'.handle'"
      ghost-class="ghost"
      chosen-class="chosen-class"
      animation="100"
      @start="onStart"
      @end="onEnd"
      itemKey="trafficData"
    >
      <template #item="{ element, index }">
        <div class="card flex">
          <div class="card-wrapper">
            <div class="header">
              <div class="title" v-if="element.switchData">資料輸入</div>
              <div class="title" v-if="element.switchImage">圖片上傳</div>
              <button type="button" @click="clickRemoveItem(index)">
                <SVGCross :color="'#71AFB6'" />
              </button>
            </div>
            <div class="content">
              <div class="data mb-[20px]" v-if="element.switchData">
                <ul>
                  <li>
                    <div class="content-title">標題</div>
                    <input
                      class="content-value"
                      v-model="element.dataTitle"
                      type="text"
                    />
                  </li>
                  <li>
                    <div class="content-title">內文</div>
                    <textarea
                      class="content-value"
                      v-model="element.dataDetail"
                    ></textarea>
                  </li>
                </ul>
              </div>
              <button
                class="btn-light w-[196px]"
                type="button"
                v-if="element.switchData && !element.switchDialogImage"
                @click="clickNewDialogImage(element)"
              >
                <SVGPlusM class="mr-[8px]" :color="'#71AFB6'" />新增彈窗圖片
              </button>
              <div
                class="dialog-image"
                v-if="element.switchData && element.switchDialogImage"
              >
                <div class="flex justify-end mb-[-6px]">
                  <button
                    class="dialog-delete"
                    type="button"
                    @click="clickRemoveDialogImage(element)"
                  >
                    <SVGCross :color="'#71AFB6'" />
                  </button>
                </div>
                <ul>
                  <li>
                    <div class="content-title">彈窗按鈕標題</div>
                    <input
                      class="content-value"
                      type="text"
                      v-model="element.dataDialogImageTitle"
                    />
                  </li>
                  <li>
                    <div class="content-title">彈窗圖片上傳</div>
                    <UploadOption
                      class="content-value"
                      :defaultFile="element.dataDialogImage.name"
                      @getUploadFile="emitGetDialogImage($event, element)"
                    />
                  </li>
                </ul>
              </div>
              <div class="image" v-if="element.switchImage">
                <ul>
                  <li>
                    <UploadOption
                      class="w-[100%]"
                      :defaultFile="element.dataImage.name"
                      @getUploadFile="emitGetImage($event, element)"
                    />
                  </li>
                </ul>
                <div class="note mt-[5px]">
                  (須以jpg.png格式之檔案上傳，檔案大小以3 MB為限)
                </div>
              </div>
            </div>
          </div>
          <div class="w-[40px] flex items-center justify-center handle">
            <SVGDrag :color="'#C4C4C4'" />
          </div>
        </div>
      </template>
    </draggable>

    <div class="footer">
      <div class="flex">
        <button class="btn-light w-[160px]" type="button" @click="clickNewData">
          <SVGPlusM class="mr-[8px]" :color="'#71AFB6'" />新增資訊
        </button>
        <button
          class="btn-light w-[160px] ml-[20px]"
          type="button"
          @click="clickNewImage"
        >
          <SVGPlusM class="mr-[8px]" :color="'#71AFB6'" />新增圖片
        </button>
      </div>
      <div class="flex">
        <button class="btn-light w-[160px]" type="button" @click="clickPreview">
          <img :src="eye" alt="" />預覽模板
        </button>
        <button
          class="btn-mix w-[124px] ml-[20px]"
          type="button"
          @click="clickSave"
        >
          <img :src="camera" alt="" />儲存
        </button>
      </div>
    </div>
  </section>
</template>
<style lang="scss" scoped>
.dialog {
  max-width: 100%;
  overflow-y: auto;
  .dialog-image-footer {
    display: flex;
    justify-content: center;
    color: #ffffff;
    font-size: 32px;
    font-family: GenSenRounded;
  }
  .dialog-header {
    padding-top: 16px;
    padding-left: 30px;
    padding-right: 30px;
    display: flex;
    justify-content: space-between;

    font-family: GenSenRounded;
    font-weight: 500;
    font-size: 24px;
    color: #393334;

    ul {
      display: flex;
      align-items: center;
      li {
        margin-left: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background-color: #393334;
        color: #ffffff;
        font-size: 20px;
      }
    }
  }
  .dialog-content {
    padding-left: 30px;
    padding-right: 30px;
    margin-bottom: 20px;
    ul {
      li {
        margin-top: 20px;
        .info-header {
          display: flex;
          align-items: center;
          font-family: GenSenRounded;
          font-weight: 500;
          font-size: 16px;
          color: #a17d3f;
        }
        pre {
          font-family: GenSenRounded;
          font-weight: 500;
          color: #393334;
          font-size: 12px;
          white-space: pre-wrap;
          word-wrap: break-word;
        }
        .dialog_switch {
          width: fit-content;
          min-width: 100px;
          height: 30px;
          background-color: #393334;
          border-radius: 33.38px;
          padding-top: 6px;
          padding-bottom: 6px;
          padding-left: 9px;
          padding-right: 9px;
          display: flex;
          justify-content: center;
          align-items: center;

          font-family: GenSenRounded;
          font-weight: 500;
          font-size: 9px;
          color: #ffffff;
        }
      }
    }
  }
}

.card-wrapper {
  width: calc(100% - 40px);
  border-bottom: none;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  .title {
    color: #71afb6;
  }
}

.chosen-class {
  box-shadow: 0px 0px 15px 3px #00000026;
  opacity: 1 !important;
}

.content {
  .dialog-image {
    .dialog-delete {
      display: flex;
      justify-content: end;
      position: relative;
      background-color: #ffffff;
      width: 30px;
    }
    ul {
      border-top: 1px solid #c4c4c4;
    }
  }
  ul {
    li {
      display: flex;
      align-items: center;
      margin-top: 20px;

      .content-title {
        width: fit-content;
        white-space: nowrap;
      }
      .content-value {
        margin-left: 20px;
        width: 100%;
      }
    }
    input {
      border: 1px solid #c4c4c4;
      border-radius: 10px;
      padding-top: 7px;
      padding-bottom: 7px;
      padding-right: 20px;
      padding-left: 20px;
      font-size: 18px;
    }
    textarea {
      border: 1px solid #c4c4c4;
      border-radius: 10px;
      padding-top: 7px;
      padding-bottom: 7px;
      padding-right: 20px;
      padding-left: 20px;
      font-size: 18px;
    }
  }
  .image {
    .note {
      font-size: 14px;
    }
  }
}
.footer {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  margin-right: 30px;
  margin-left: 30px;
  margin-bottom: 20px;
}
.handle {
  cursor: url("../assets/cursor/move_black.png"), move;
  color: black;
}
</style>
