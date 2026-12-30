<script setup>
import { ref } from "vue";

import SVGPlus from "../assets/SVGPlus.vue";
import SVGCross from "../assets/SVGCross.vue";

const props = defineProps({
  slotList: Array,
  model: Number
})

const emit = defineEmits(["newData" ,"getSlot", "deleteSlot"])

const activeSlotName = ref('') // todo: 預設 slot

function clickNewData() {
  emit("newData")
  activeSlotName.value = ""
}

function selectSlot(e) {
  emit("getSlot", e)
  activeSlotName.value = e.name
}

function removeSlot(e) {
  emit("deleteSlot", e.name)
}

</script>
<template>
  <div class="content-slot">
    <ul>
      <li class="slot">
        <button class="slot-no-data" :class="{ active_slot: model === 0 }" type="button" @click="clickNewData">
          <SVGPlus class="mr-[10px]" :color="model === 0 ? '#FFFFFF' :'#71AFB6'" />
          <div
            :style="{
              color: model === 0 ? '#FFFFFF' :'#71AFB6',
            }"
          >
            新增資料
          </div>
        </button>
      </li>
      <li class="slot" v-for="slot in slotList">
        <div
          class="slot-item justify-between"
          :class="{ active_slot: activeSlotName === slot?.name && model !== 0 }"
          :style="{ borderRadius: slot.info_mark?'0 10px 10px 10px':'10px'}"
          v-if="slot"
        >
          <div class="slot-status" :style="{ backgroundColor: slot.info_mark === '上架中'?'#FF8B8B':slot.info_mark === '待上架'?'#F9C357':'#EAF3F4',
            color: slot.info_mark === '已過期'?'#71AFB6':'#FFFFFF'
          }" v-if="slot.info_mark">{{ slot.info_mark }}</div>
          <button class="slot-name" type="button" @click="selectSlot(slot)">
            {{ slot.name }}
          </button>
          <SVGCross
            class="cursor-pointer"
            :color="activeSlotName === slot.name && model !== 0 ? '#FFFFFF' : '#71AFB6'"
            @click="removeSlot(slot)"
          />
        </div>
        <button
          class="slot-item justify-between"
          type="button"
          v-if="!slot"
        >
          <div class="slot-name">
          </div>
          
        </button>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.content-slot {
  margin-top: 20px;
  margin-bottom: -20px;
  .slot {
    position: relative;
    display: inline-block;
    margin-right: 20px;
    margin-bottom: 20px;
    width: calc(25% - 15px);
    height: 40px;
    &:nth-of-type(4n) {
      margin-right: 0;
    }
    .slot-no-data {
      border: 1px dashed #71afb6;
      border-radius: 10px;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      padding-left: 20px;
      padding-right: 20px;
      font-size: 18px;
    }
    .slot-item {
      background-color: #eaf3f4;
      color: #71afb6;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      padding-left: 20px;
      padding-right: 20px;
      font-size: 18px;
      .slot-status {
        position: absolute;
        top: -17px;
        left: 0;
        border-radius: 4px 4px 0 0;
        background-color: black;
        font-size: 12px;
        color: #FFFFFF;
        height: 17px;
        padding: 2px 8px 2px 8px;
        display: flex;
        align-items: center;
      }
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
      border: none;
    }

  }
}
</style>
