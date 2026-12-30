<script setup>
import { ref, watch, toRef } from "vue";
import { onClickOutside } from "@vueuse/core";
import { useToast } from "primevue/usetoast";

import SVGCross from "../../assets/SVGCross.vue";

import upload from "../../assets/upload.svg"
import illustrate from "../../assets/illustrate.svg"

const props = defineProps({
  defaultFile: Object,
  uploadLimit: String
})

const emit = defineEmits(["getUploadFile"])

const toast = useToast()

const selectedFile = ref(null);

const fileInput = ref(null);
const selectedFileName = ref('')
const fileList = ref([])
const fileSaveHeader = ref(null)
const toggleExplain = ref(false) // 說明開關

function handleFileUpload(event) {
  selectedFile.value = event.target.files[0];
  if(selectedFile.value) {
    selectedFileName.value = selectedFile.value.name
  }
}

function triggerFileInput() {
  selectedFile.value = null;
  selectedFileName.value = ''
  fileInput.value.click();
}

function saveFile() {
  if(fileList.value.length === 3) {
    toast.add({
      severity: "warn",
      summary: "上傳圖片數量已達上限!",
      detail: "圖片上傳數量限制：3張",
      life: 10000,
    });
  } else {

    if(selectedFile.value) {
      fileList.value.push({
          name: selectedFileName.value,
          file: selectedFile.value,
      })
      emit("getUploadFile", fileList.value)
    }
  }
}

function deleteInput () {
  fileInput.value.value = null // 因為是取用被隱藏的 input 的 value，所以刪除時是操作 input
  selectedFile.value = null;
  selectedFileName.value = ''
}

function removeFile (index) {
    fileList.value.splice(index, 1)
    emit("getUploadFile", fileList.value)
}

function closeExplain() {
  toggleExplain.value = false
}

function handleShowExplain () {
  toggleExplain.value = true
}

function handleCloseExplain () {
  toggleExplain.value = false
}

onClickOutside(fileSaveHeader, () => closeExplain())

watch(toRef(props, 'defaultFile'), (newValue) => {
  fileList.value = []
  newValue.name.forEach((e, index) => {
    fileList.value.push({
      name: e,
      file: newValue.url[index]
    })
  })
}, {
  immediate: true
})

</script>
<template>
  <div class="upload-option">
    <div class="flex">
      <input
        type="file"
        accept=".jpg, .png, .jpeg"
        ref="fileInput"
        @change="handleFileUpload"
        style="display: none"
      />
      <button class="btn-mix w-[148px]" type="button" @click="triggerFileInput">
        選擇檔案...
      </button>
      <div class="file-name">
        <div>
          {{ selectedFileName }}
        </div>
        <button type="button" @click="deleteInput">
          <SVGCross :color="'#C4C4C4'" />
        </button>
    </div>
    <button class="upload btn-mix w-[100px] flex justify-center mr-[0px]" type="button" @click="saveFile">
        <img :src="upload" alt="">
    </button>
      
    </div>
    <div class="limit" v-if="uploadLimit">
      (須以jpg.png格式之檔案上傳，檔案大小以3MB為限，圖片<span style="color: #71AFB6">{{ uploadLimit }}</span>，不符合此大小將被裁切)
    </div>

    <div class="file-save">
        <div class="header">
            <div class="title">圖片圖庫</div>
            <button type="button" @mouseover="handleShowExplain" @mouseleave="handleCloseExplain" ref="fileSaveHeader">
                <img :src="illustrate" alt="">
            </button>
            <div class="explain ml-[10px]" v-show="toggleExplain">
              <div class="illustrate">
                <div>圖片上傳數量限制：3張</div>
                <div>上傳圖片數量未達3張可能無法順利啟動輪播功能</div>
              </div>
            </div>
        </div>
        <div class="content">
            <ul class="flex">
                <li v-for="(file, index) in fileList">
                    <div class="file-wrapper">
                      <div class="name">
                          {{ file.name }}
                      </div>
                      <button type="button" @click="removeFile(index)">
                          <SVGCross :color="'#FFFFFF'" />
                      </button>
                    </div>
                    <div class="full-name">{{ file.name }}</div>
                </li>
            </ul>
        </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.upload-option {
  .file-name {
    width: calc(100% - 100px);
    height: 40px;
    border: 1px solid #c4c4c4;
    border-right: none;
    border-radius: 10px 0 0 10px;
    padding-top: 7px;
    padding-bottom: 7px;
    padding-right: 15px;
    padding-left: 15px;
    margin-left: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;

}
.upload {
    border-radius: 0 10px 10px 0;
    img {
      margin-right: 0;
    }
}
  .limit {
    font-size: 14px;
    margin-top: 10px;
  }
  .file-save {
    margin-top: 10px;
      .header {
        display: flex;
        align-items: center;
        height: 27px;
          .title {
            font-size: 18px;
            color: #575757;
            margin-right: 5px;
          }
          .explain {
            display: flex;
            align-items: center;
            .illustrate {
              position: relative;
              z-index: 999;
              max-width: 228px;
              min-height: 40px;
              border-radius: 10px;
              background-color: #63A7C8;
              color: #FFFFFF;
              font-size: 14px;
              padding: 10px;
              user-select: none;
              box-shadow: 0px 0px 10px 0px #00000026;

            }
            &::before {
              content: '';
              width: 8px;
              height: 15px;
              background-color: #63A7C8;
              clip-path: polygon(
                100% 0,
                100% 100%,
                0 50%,
              );
            }
          }
      }

      .content {
        margin-top: 5px;
        width: 100%;
        height: 60px;
        border-radius: 10px;
        border: 1px solid #C4C4C4;
        padding: 10px;

        ul {
            li {
                width: 231px;
                height: 40px;
                border-radius: 10px;
                background-color: #71AFB6;
                margin-right: 10px;
                font-size: 18px;
                color: #FFFFFF;
                .file-wrapper {
                  padding: 10px;
                  height: 40px;
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  .name {
                      white-space: nowrap;
                      overflow: hidden;
                      text-overflow: ellipsis;
                  }
                }
                .full-name {
                  width: fit-content;
                  white-space: nowrap;
                  padding: 3px;
                  font-size: 12px;
                  background-color: #575757;
                  border-radius: 5px;
                  opacity: 0;
                }

                &:hover .full-name {
                  opacity: 1;
                }
            }
        }
      }
  }
}
</style>
