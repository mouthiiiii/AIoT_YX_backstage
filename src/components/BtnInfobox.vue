<template>
    <div
      class="info-pop"
      @mouseover="InfoShow = true"
      @mouseout="InfoShow = false"
    >
      <button >
        <div class="wrapper-dialog ">
          <div
            v-show="InfoShow"
            class="text-white bg-[#63a7c8]"
            :class="'dialog-' + direction"
            :style="'top:' + props.top + 'px'"
          >
            <span
              class="text-[14px] whitespace-pre-line"
              v-for="(line, index) in contentLines"
              :key="line"
            >
              {{ line }}
              <br v-show="index !== contentLines.length - 1" />
            </span>
            <a
              class="text-[14px]  whitespace-pre-line"
              target="_blank"
              :href="linkLoca"
              >{{ link }}</a
            >
            <span class="text-[14px] whitespace-pre-line" >
              {{ contentBehind }}
            </span>
            <div
              :class="{
                container__arrow: direction == 'right' || direction == 'right-1',
                'tooltip-top': direction == 'top',
              }"
            ></div>
          </div>
        </div>
      </button>
    </div>
  </template>
  
<script setup>
import {ref, computed} from "vue";

const props = defineProps({
  content: String,
  contentBehind: String,
  direction: String,
  top: Number,
  link: String,
  linkLoca: String,
})

const InfoShow = ref(false)

const contentLines =computed(() => props.content?.replace(/\\n/g, "\n").split("\n") )
</script>

  
  <style scoped>
  .wrapper-dialog {
    height: 40px;
    left: -5px;
    top: -10px;
    width: 30px;
    position: relative;
  }
  
  .info-pop {
    position: relative;
    display: contents;
  }
  
  button {
    background-image: url("../assets/questionMark.svg");
    background-repeat: no-repeat;
    background-size: contain;
    width: 20px;
    height: 20px;
    position: relative;
    top: -2px;
    /* opacity: 0.8; */
  }
  
  button:hover {
    background-image: url("../assets/questionMarkHover.svg");
    /* opacity: 1; */
  }
  
  button:focus {
    box-shadow: none !important;
  }
  
  .dialog-right {
    background-color: #63a7c8;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgb(0 0 0 / 35%);
    color: #fff;
    padding: 8px 10px 10px 10px;
    position: absolute;
    right: -232px;
    text-align: left;
    max-width: 220px;
    z-index: 200;
    line-height: 1;
  }
  
  /* only change the value of right */
  .dialog-right-1 {
    background-color: #63a7c8;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgb(0 0 0 / 35%);
    color: #fff;
    padding: 8px 10px 10px 10px;
    position: absolute;
    right: -203px;
    text-align: left;
    max-width: 220px;
    z-index: 200;
    line-height: 1;
  }
  
  .dialog-top {
    background-color: #63a7c8;
    border-radius: 10px;
    box-shadow: 0 1px 3px rgb(0 0 0 / 35%);
    color: #fff;
    padding: 10px;
    position: absolute;
    right: -87px;
    text-align: left;
    width: 220px;
    z-index: 200;
    line-height: 1;
  }
  
  .tooltip-top {
    border: 8px solid transparent;
    border-top-color: #63a7c8;
    bottom: -8px;
    height: 0;
    left: 53.8%;
    opacity: 1;
    pointer-events: none;
    position: absolute;
    transform: translate(-68%, 7px) rotate(360deg);
    width: 0;
    z-index: 10;
  }
  
  .container__arrow {
    /* Invisible by default */
    opacity: 1;
    pointer-events: none;
    border: 8px solid transparent;
    border-top-color: #63a7c8;
    bottom: 50%;
    left: -0.8%;
    position: absolute;
    transform: translate(-68%, 7px) rotate(90deg);
    height: 0;
    width: 0;
    z-index: 10;
  }
  
  </style>
  