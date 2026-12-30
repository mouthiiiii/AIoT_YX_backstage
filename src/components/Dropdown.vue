<template>
  <ul class="select-container" ref="dropdownContainer" :id="props?.id">
    <li class="dropdown-select" @click="showDropdown = !showDropdown">
      <span
        class="text-start text-ellipsis line-clamp-1 text-[18px]"
        :class="props?.isTextNeedOverflow ? 'word-overflow' : ''"
        v-tooltip.bottom="
          props?.isTextNeedOverflow &&
          props?.selectValue.length > props?.textMaxLength
            ? { value: props?.selectValue, class: 'tooltip-msg' }
            : { value: '', class: '' }
        "
      >
        {{ props?.selectValue }}
      </span>
      <img :src="triangleGreen" alt="綠色三角形" class="green-triangle" />
    </li>
    <li
      class="wrapper-dropdown text-start"
      :style="`max-height:${props?.mxHeight}px;top:${topSide}px;bottom:${bottomSide}px`"
      v-show="showDropdown && props?.valueArray.length !== 0"
      @mouseenter="showDropdown = true"
    >
      <div
        v-for="(option, index) in props?.valueArray"
        :key="index"
        class="options m-0"
        data-gtm="dropdown-option"
        @click="clickOption(option, index)"
      >
        <span
          class="line-clamp-1"
          data-gtm="dropdown-option"
          v-tooltip.bottom="
            option.length > props?.textMaxLength
              ? { value: option, class: 'tooltip-msg' }
              : { value: '', class: '' }
          "
          v-if="props?.isTextNeedOverflow"
        >
          {{ option }}
        </span>
        <!-- 不需要文字省略 -->
        <div class="" data-gtm="dropdown-option" v-else>
          {{ option }}
        </div>
      </div>
    </li>
  </ul>
</template>

<script setup>
import { ref, computed } from "vue";
import { onClickOutside } from "@vueuse/core";
import triangleGreen from "../assets/triangleGreen.svg";

const props = defineProps({
  //整個下拉選單的id。Google gtm埋碼會用來辨識下拉選單
  id: {
    type: String,
    default: "",
  },
  //下拉選單的定位
  position: {
    type: Object,
    default: () => ({
      top: 40,
      //   bottom: 0,
    }),
  },
  topSide: {
    type: Number,
  },
  bottomSide: {
    type: Number,
  },
  //選單的最大高度
  mxHeight: {
    type: Number,
    default: 200,
  },
  //所有選項
  valueArray: {
    type: Array,
  },
  //選擇的選項
  selectValue: {
    type: String,
  },
  //文字是否要省略符號、出現v-tooltip?
  isTextNeedOverflow: {
    type: Boolean,
    default: false,
  },
  //文字長度到多少時要出現v-tooltip?
  textMaxLength: {
    type: Number,
    default: 9,
  },
});
const topSide = computed(() => {
  return props?.position?.top;
});
const bottomSide = computed(() => {
  return props?.position?.bottom;
});

const emit = defineEmits(["select"]);
const showDropdown = ref(false);
const dropdownContainer = ref(null);

onClickOutside(dropdownContainer, () => (showDropdown.value = false));

const clickOption = (option, index) => {
  emit("select", option, index);
  showDropdown.value = false;
};
</script>

<style scoped lang="scss">
.select-container {
  min-width: 250px;
  position: relative;
  color: #575757;
  text-align: center;
  cursor: default;
}
.green-triangle {
  width: 10px;
  height: 10px;
  position: absolute;
  right: 15px;
  top: 15px;
}
.dropdown-select {
  width: 250px;
  border: 1px solid #c4c4c4;
  border-radius: 10px;
  padding: 0 14px;
  height: 40px;
  cursor: pointer;
  display: flex;
  justify-content: start;
  align-items: center;
}
.wrapper-dropdown {
  width: 100%;
  position: absolute;
  box-shadow: none;
  border: 1px solid #c4c4c4;
  border-radius: 10px;
  background-color: white;
  z-index: 50;
  max-height: 200px;
  overflow-x: hidden;
  overflow-y: auto;
  cursor: pointer;

  .options {
    color: #575757;
    display: flex;
    justify-content: start;
    align-items: center;
    font-size: 18px;
    padding: 11px 14px;
    line-height: 18px;
  }
  .options:hover {
    background-color: #eaf3f4;
  }
}
</style>
