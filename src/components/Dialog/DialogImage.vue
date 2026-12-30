<script setup>
import SVGCross from "../../assets/SVGCross.vue";

const props = defineProps({
  contentStyle: Object,
  infoHeight: String,
  maskBorderRadius: String,
});

const emit = defineEmits(["closeModal"]);

function closeModal() {
  emit("closeModal");
}
function clickMask() {}
</script>
<template>
  <div class="modal">
    <div class="mask" :style="{
      borderRadius: maskBorderRadius || '10px'
    }" @click="clickMask"></div>
    <div
      class="modal-content"
      :style="{
        width: contentStyle?.width,
        height: contentStyle?.height,
        top: contentStyle?.top,
      }"
    >
      <div class="info" :style="{ height: infoHeight}">
        <slot />
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.modal {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 9999;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  .modal-content {
    position: relative;
    top: 30px;
    width: calc(100% - 10px);
    height: 600px;

    .header {
      display: flex;
      justify-content: end;
      align-items: center;
      height: 30px;
      background: linear-gradient(to right, #b5dbe0 0%, #71aeb5 100%);
      border-radius: 10px 10px 0 0;
      padding-right: 10px;
    }
    .info {
      overflow-y: auto;
      text-align: start;
      &::-webkit-scrollbar {
        width: 8.5px;
      }
      &::-webkit-scrollbar-track {
        margin-top: 10px;
        margin-bottom: 10px;
      }
    }
  }
  .mask {
    position: absolute;
    width: 100%;
    height: 100%;

    background: #00000099;
  }
}
</style>
