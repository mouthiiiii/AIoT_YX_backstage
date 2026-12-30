<script setup>
import { ref, watch } from "vue"
import { useRoute, useRouter } from "vue-router"

import Tab from "../components/Tab.vue";

const route = useRoute()
const router = useRouter()

const defaultTab = ref('')
const tabList = ["新增", "排序"];

function getActiveTable(e) {
  // 取得現在 tab 的狀態
  switch (e) {
    case "排序":
        router.push({
          path: "/News/NewsSort",
          query: {
            tab: e
          }
        })
        break;
    default:
        router.push({
          path: "/News",
          query: {
            tab: e
          }
        })
        break;
  }
}

watch(route, (newValue) => {
  if(newValue.fullPath.includes("/NewsSort")) {
    defaultTab.value = '排序'
  } else {
    defaultTab.value = '新增'
  }
}, {
  immediate: true
})
</script>
<template>
  <section class="news">

    <div class="flex items-center justify-start h-[40px] mr-[30px]">
      <div class="subject">最新消息</div>
      <Tab class="tab" :tabList="tabList" :defaultTab="defaultTab"  @getActiveTable="getActiveTable" />
    </div>
    <router-view></router-view>

  </section>
  
</template>
<style lang="scss" scoped>
.news {
  .tab {
    margin-left: 24px;
  }
}
</style>
