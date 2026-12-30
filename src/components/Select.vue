<script setup>
import { ref, watch } from "vue";
import { onClickOutside } from "@vueuse/core";

import SVGPolygon from "../assets/SVGPolygon.vue";

const props = defineProps({
  list: Array,
  dropArrowColor: String,
  datalist: Boolean,
  optionWidth: String,
  defaultItem: String,
});

const emit = defineEmits(["getSelectValue"])


const target = ref(null)
const selectValue = ref(props.defaultItem || props.list[0]);
const isSelectClick = ref(false);
const activeOption = ref(props.list[0])


function clickOption(e) {
  selectValue.value = e;
  activeOption.value = e;
  isSelectClick.value = !isSelectClick.value;
}
function clickSelect() {
  isSelectClick.value = !isSelectClick.value;
}
function closeOption() {
  isSelectClick.value = false
}
onClickOutside(target, () => closeOption())

watch(selectValue, (newValue) => {
  emit("getSelectValue", newValue)
})
</script>
<template>
  <div ref="target">
    <div class="select" @click="clickSelect">
      <div v-if="!datalist">{{ selectValue }}</div>
      <input type="text" v-model="selectValue" v-if="datalist">
      <SVGPolygon :color="dropArrowColor" />
    </div>
    <div class="option-wrapper" v-if="isSelectClick">
        <ul class="option" :style="{
          width: optionWidth
        }">
            <li :class="{ active :activeOption === option }" v-for="option in list" @click="clickOption(option)">
              {{ option }}
            </li>
      </ul>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.select {
  padding-left: 20px;
  padding-right: 20px;
  height: 40px;
  border: 1px solid #C4C4C4;
  border-radius: 10px;
  font-size: 18px;
  font-weight: 400;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  
  input {
    position: relative;
    z-index: 1;
    max-width: calc(100% - 30px);
    font-size: 32px;
    border: none;
  }
}
.option-wrapper {
  position: relative;
  z-index: 999;
  width: 100%;
  height: 0;
  margin-top: -20px;
  margin-left: 20px;
  

  .option {
    margin-top: 20px;
    margin-left: -20px;
    z-index: 10000;
    border: 1px solid #C4C4C4;
    border-radius: 10px;
    box-shadow: 0px 0px 5px 3px #0000000D;
  
    font-size: 18px;
    background-color: #FFFFFF;
  
    li {
      padding-left: 15px;
      padding-right: 15px;
      padding-top: 10px;
      padding-bottom: 10px;
      height: 47px;
      cursor: pointer;
  
      &:hover {
        background-color: #EAF3F4
      }
      &:active {
        background-color: #EAF3F4;
      }
      &:first-of-type {
        border-radius: 10px 10px 0 0;
      }
      &:last-of-type {
        border-radius: 0 0 10px 10px;
      }
    }
  
    .active {
        background-color: #EAF3F4;
    }
  }
}
</style>
