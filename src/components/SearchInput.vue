<!-- 搜尋框 -->
<template>
  <div class="wrapper-searchInput">
    <img :src="searchIcon" alt="放大鏡" class="search-icon" />
    <input
      type="text"
      class="search-input"
      v-model="keyword"
      :placeholder="props.placeHolder"
      @change="search"
    />
    <img :src="greenX" alt="X" class="reset-icon" @click="keyword = ''" />
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

//picture
import searchIcon from "../assets/searchIcon.svg";
import greenX from "../assets/greenX.svg";

const keyword = ref("");
const emits = defineEmits(["search", "reset"]);
const props = defineProps({
  placeHolder: {
    type: String,
    default: "",
  },
});

watch(keyword, (keyword) => {
  if (keyword.trim() === "") {
    //沒有關鍵字
    emits("reset");
  } else {
    emits("search", keyword);
  }
});
</script>

<style scoped>
.wrapper-searchInput {
  position: relative;
  display: flex;
  width: 250px;
  height: 40px;
}
.search-icon {
  position: absolute;
  width: 20px;
  height: 20px;
  top: 10px;
  left: 16px;
}
.reset-icon {
  position: absolute;
  right: 16px;
  top: 15px;
  cursor: pointer;
  width: 12px;
  height: 12px;
}
</style>
