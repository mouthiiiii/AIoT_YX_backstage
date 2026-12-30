<script setup>
import { ref, watch, computed } from "vue";
import { useRoute } from "vue-router";
import Toast from 'primevue/toast';
import Header from "./components/Header.vue";
import Loading from "./components/Loading.vue";
import Navbar from "./components/Navbar.vue";
import { useConfirm } from "primevue/useconfirm"
import SVGCross from './assets/SVGCross.vue'

const isLoading = ref(false);
const route = useRoute();
const confirm = useConfirm();
const isLogin = computed(() => {
  return route.path === "/Login";
});

watch(route, (route) => {
  // console.log("route:", route.path)
});
</script>

<template>
  <div class="flex flex-col w-screen min-h-screen overflow-hidden">
    <Loading v-if="isLoading" />
    <Header v-if="!isLogin" />
    <ConfirmDialog></ConfirmDialog>
    <Toast position="top-center" ref="toast"/>
    <div class="w-full flex flex-1">
      <Navbar v-if="!isLogin" />
      <router-view
        class="router-view w-[calc(100%-220px)] h-[calc(100vh-100px)]"
      ></router-view>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.router-view {
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 8.5px;
  }
  &::-webkit-scrollbar-track {
    margin-top: 10px;
    margin-bottom: 10px;
  }
}
</style>
