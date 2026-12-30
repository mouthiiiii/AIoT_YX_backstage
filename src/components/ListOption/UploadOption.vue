<script setup>
import { ref, watch, toRef } from "vue";

import SVGCross from "../../assets/SVGCross.vue";

const props = defineProps({
  defaultFile: String,
  uploadLimit: String,
  previewImage: true,
  required: {
    type: Object,
    default: {
      enable: false,
      remind: ''
    }
  },
});

const emit = defineEmits(["getUploadFile", "deleteInput"]);

const selectedFile = ref(null);

const fileInput = ref(null);
const selectedFileName = ref("");

const fileImage = ref('')

const overLimit = ref(false)

function handleFileUpload(event) {
  overLimit.value = false
  
  selectedFileName.value = "";
  if(event.target.files[0].size <= 3145728) {
      selectedFile.value = event.target.files[0];
      selectedFileName.value = selectedFile.value.name;
      console.log(selectedFile.value, selectedFileName.value)
    
      if(selectedFile.value) {
        const reader = new FileReader();
        reader.onload = (e) => {
          fileImage.value = e.target.result
        };
        reader.readAsDataURL(selectedFile.value)
      }
      console.log(selectedFileName.value)
  } else {
    overLimit.value = true
  }
}

function triggerFileInput() {
  fileInput.value.click();
}

function deleteInput() {
  fileInput.value.value = null; // 因為是取用被隱藏的 input 的 value，所以刪除時是操作 input
  selectedFileName.value = "";
  selectedFile.value = null;
  fileImage.value = ''
  emit("deleteInput")
}

watch(selectedFile, (newValue) => {
  emit("getUploadFile", newValue);
});
watch(toRef(props, 'defaultFile'),
  (newValue) => {
    selectedFileName.value = newValue;
  }, { immediate: true }
);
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
      <div class="small-image-preview mr-[24px]" v-if="previewImage">
        <img :src="fileImage" alt="" />
      </div>
      <button class="btn-mix w-[148px]" type="button" @click="triggerFileInput">
        選擇檔案...
      </button>
      <div :style="{
          width: previewImage ? 'calc(100% - 234px)' : 'calc(100% - 170px)'
        }">
        <div class="file-name" :class="{ required: required.enable || overLimit }">
          <div>
            {{ selectedFileName }}
          </div>
          <button type="button" @click="deleteInput">
            <SVGCross :color="'#C4C4C4'" />
          </button>
        </div>
        <div class="required_info" v-if="required.enable && !uploadLimit">
          {{ required.remind }}
        </div>
      </div>
    </div>
    <div class="limit" v-if="uploadLimit">
      (須以jpg.png格式之檔案上傳，檔案大小以3MB為限，圖片
      <span style="color: #71afb6">{{ uploadLimit }}</span>
      ，不符合此大小將被裁切)
      <span style="color: #FF0000" v-if="overLimit">格式不符，請重新上傳</span>
      <span style="color: #FF0000" v-if="required.enable">{{ required.remind }}</span>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.upload-option {
  .small-image-preview {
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
  .file-name {
    width: 100%;
    height: 40px;
    border: 1px solid #c4c4c4;
    border-radius: 10px;
    padding-top: 7px;
    padding-bottom: 7px;
    padding-right: 15px;
    padding-left: 15px;
    margin-left: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .required {
    border: 1px solid #ff0000;
  }
  .limit {
    font-size: 14px;
    margin-top: 10px;
  }
  .required_info {
    height: 0;
    font-size: 12px;
    color: #fb0a0a;
    margin-left: 24px;
  }
}
</style>
