<script setup>
const props = defineProps({
  renderData: Object
});

</script>
<template>
  <div class="dash-board flex flex-col">
    <div class="dash-board-title">熱門品牌總點擊</div>
    <hr />
    <div class="overflow-search">
      <div v-if="renderData.labels.length !== 0">
        <ul
          class="word-cloud"
          v-for="(data, index) in renderData.labels"
          :key="index"
        >
          <li class="w-full flex justify-between">
            <span class="flex">
              <span class="flex-[5] line-clamp-1">
                {{ index + 1 }}
              </span>
              <span>.&nbsp;</span>
              {{ data }}
            </span>

            <span>{{ renderData.counts[index]?.toLocaleString() }}</span>
          </li>
        </ul>
      </div>
      <div class="no-data" v-else>此時間段無資料</div>
    </div>
  </div>
</template>

<style scoped>
.dash-board {
  padding: 20px 20px 0 20px;
}
.dash-board-title {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}
.dash-board-title::after {
  content: "";
  display: inline-block;
  margin-left: 10px;
  background-image: url("../../assets/searchIconGreen.svg");
  background-size: cover;
  width: 20px;
  height: 20px;
}
.overflow-search {
  flex-grow: 1;
  overflow: auto;
  position: relative;
}
.word-cloud {
  padding: 7px 0;
  font-size: 18px;
  font-weight: 400;
  color: #575757;
}
.no-data {
  color: #c4c4c4;
  position: absolute;
  top: 50%;
  left: 30%;
}
</style>
