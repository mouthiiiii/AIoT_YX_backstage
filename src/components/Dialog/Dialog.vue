<script setup>
import SVGCross from "../../assets/SVGCross.vue";

const props = defineProps({
  contentStyle: Object,
  infoHeight: String,
  hasCross: Boolean,
});

const emit = defineEmits(["closeModal"]);

function closeModal() {
  emit("closeModal");
}
function clickMask() {}
</script>
<template>
  <div class="modal">
    <div class="mask" @click="clickMask"></div>
    <div
      class="modal-content"
      :style="{
        width: contentStyle?.width,
        height: contentStyle?.height,
        top: contentStyle?.top,
      }"
    >
      <div class="header">
        <button type="button" @click="closeModal" v-if="!hasCross">
          <SVGCross :color="'#FFFFFF'" />
        </button>
      </div>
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
  display: flex;
  justify-content: center;
  .modal-content {
    position: relative;
    top: 10vh;
    width: 465px;
    height: 600px;
    background-color: #ffffff;
    border-radius: 10px;
    transition: height 0.3s;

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
    min-height: 100vh;

    background-color: #00000066;
  }
}
</style>
