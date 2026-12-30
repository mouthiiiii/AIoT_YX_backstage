<!-- 尚未完成的提示訊息彈窗 -->
<template>
  <div
    class="wrapper-tooltip"
    @mouseover="showTooltip = true"
    @mouseout="showTooltip = false"
  >
    <!-- <ul class="tooltip left-0 top-0 absolute z-30">
      <li class="square" :class="`square-${props?.position}`"></li>
      <li v-for="word in dialog">
        {{ word }}
      </li>
    </ul> -->
    <button class="question-mark">
      <!-- <ul class="tooltip absolute">
        <li class="square" :class="`square-${props?.position}`"></li>
        <li v-for="word in dialog">
          {{ word }}
        </li>
      </ul> -->
    </button>
    <!-- <img
      :src="questionMarkHover"
      alt="問題(被hover)"
      class="question-mark"
      v-if="showTooltip"
    />
    <img :src="questionMark" alt="問題" class="question-mark" v-else /> -->

    <!-- <div
          v-show="InfoShow"
          :class="'child-popout-' + direction"
          :style="'top:' + this.$props.top + 'px'"
        >
          <span
            class="font-14"
            style="white-space: pre-line"
            v-for="(line, index) in contentLines"
            :key="line"
          >
            {{ line }}
            <br v-show="index !== contentLines.length - 1" />
          </span>
          <a
            class="font-14 White BLue"
            style="white-space: pre-line"
            target="_blank"
            :href="linkLoca"
            >{{ link }}</a
          >
          <span class="font-14" style="white-space: pre-line">
            {{ contentBehind }}
          </span>
          <div
            :class="{
              container__arrow: direction == 'right' || direction == 'right-1',
              'container__arrow-inCustomLabel-trd': direction == 'top',
            }"
          ></div>
        </div> -->
  </div>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import Tooltip from "primevue/tooltip";

//picture
import questionMark from "../assets/questionMark.svg";
import questionMarkHover from "../assets/questionMarkHover.svg";

const showTooltip = ref(false);
const props = defineProps({
  //tooltip的位置
  position: {
    type: String,
    default: "left",
  },
  //顯示的文字
  content: {
    type: [String, Array],
    default: "",
    required: true,
  },
  //文字內的連結
  link: {
    type: String,
    default: "",
  },
});

//
const dialog = computed(() => {
  return props.content?.replace(/\\n/g, "\n").split("\n");
});
</script>

<style scoped>
button {
  width: 20px;
  height: 20px;
  background-image: url("../assets/questionMark.svg");
  position: relative;
}
button:hover {
  background-image: url("../assets/questionMarkHover.svg");
}
.wrapper-tooltip {
  /* background-repeat: no-repeat;
  background-size: contain;
  width: 20px;
  height: 20px; */
  position: relative;
  cursor: pointer;
  z-index: 10;
  margin-left: 5px;
}
/* .wrapper-tooltip:hover {
  background-image: url("../assets/questionMarkHover.svg");
} */
.question-mark {
  width: 20px;
  height: 20px;
  position: relative;
  background-image: url("../assets/questionMark.svg");
}
.question-mark:hover {
  background-image: url("../assets/questionMarkHover.svg");
}
.tooltip {
  max-width: 220px;
  position: relative;
  color: white;
  background-color: #63a7c8;
  padding: 10px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.35);
  line-height: 1;
  font-size: 14px;
  text-align: left;
  white-space: wrap;
  z-index: 10;
}
.square {
  width: 12px;
  height: 12px;
  rotate: 45deg;
  background-color: #63a7c8;
  position: absolute;
}
.square-left {
  left: -6px;
  top: 35%;
}
</style>
