<script setup>
import { watch, ref } from "vue";

const props = defineProps({
  tabList: Array,
  defaultTab: String,
});
const emit = defineEmits(["getActiveTable"])

const activeTab = ref();

function toggleTab(tab) {
    emit("getActiveTable", tab)
}

watch(props, () => {
  activeTab.value = props.defaultTab
}, {
  immediate: true
})
</script>
<template>
  <div class="tab" :style="{ width: `calc(115px * ${tabList.length})`}">
    <button class="tab-item" :class="{ active: activeTab === tab }" @click="toggleTab(tab)" v-for="tab in tabList">
      {{ tab }}
    </button>
  </div>
</template>
<style lang="scss" scoped>
.tab {
  display: flex;
  justify-content: space-around;
  height: 40px;
  background-color: #eaf3f4;
  border-radius: 10px;
  .tab-item {
    width: 115px;
    height: 40px;
    border-radius: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .active {
    background-color: #71afb6;
    color: #ffffff;
  }
}
</style>
