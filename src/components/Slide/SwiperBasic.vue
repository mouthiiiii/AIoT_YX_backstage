<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay} from "swiper/modules";

import "swiper/css";

const props = defineProps({
  sliderStyle: Object,
  slideList: Array,
})

const modules = [Autoplay];


</script>
<template>
  <swiper
    class="mySwiper"
    :modules="modules"
    :loop="true"
    :autoplay="{
      delay: 2500,
      disableOnInteraction: false,
    }"
    :style="{
      width: sliderStyle?.width,
      height: sliderStyle?.height
    }"
    v-if="slideList.length"
  >
    <swiper-slide v-for="slide in slideList">
      <img :src="slide" alt='' :style="{
        borderRadius: sliderStyle?.border
      }" />
    </swiper-slide>
    
  </swiper>
</template>
<style lang="scss" scoped>
.mySwiper {
  .swiper-slide {
    height: calc(100% - 48px);
    img {
      width: 100%;
      max-height: 100%;
    }
  }
}
</style>
