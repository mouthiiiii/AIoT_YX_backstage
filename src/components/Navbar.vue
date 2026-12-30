<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

//picture

import dataInfoBlue from "../assets/navBar/dataInfoBlue.svg";

import SVGCustomArrow from "../assets/navBar/SVGCustomArrow.vue";

const route = useRoute();
const router = useRouter();
const navLv = ref({}); //分頁權限
const focusPath = ref(""); //目前點擊的路徑
const activeNavName = ref(route.name); // 正在顯示畫面對應的導覽列
const navbarList = ref([
  // {
  //   name: "主頁",
  //   lv: "Home",
  //   focus: "Home",
  //   path: "/Home",
  //   img: "",
  //   imgFocus: "",
  //   children: [],
  // }, demo隱藏
  {
    name: "最新消息",
    lv: "News", //後端權限的參數名稱
    focus: "News", //是否被focus的參數
    path: "/News",
    img: "",
    imgFocus: "",
    children: [],
  },
  {
    name: "樓層導覽",
    lv: "FloorGuide", //後端權限的參數名稱
    focus: "FloorGuide", //是否被focus的參數
    path: "",
    img: "",
    imgFocus: dataInfoBlue,
    children: [
      {
        name: "品牌資料",
        lv: "BrandInfo",
        focus: "BrandInfo",
        path: "/BrandInfo",
        img: "",
        imgFocus: "",
        children: [],
      },
      {
        name: "地圖指引",
        lv: "MapUpload",
        focus: "MapUpload",
        path: "/MapUpload",
        img: "",
        imgFocus: "",
        children: [],
      },
    ],
  },
  {
    name: "數據資料",
    lv: "DataInfo", //後端權限的參數名稱
    focus: "DataInfo", //是否被focus的參數
    path: "",
    img: "",
    imgFocus: dataInfoBlue,
    children: [
      {
        name: "人臉數據資料",
        lv: "ImageInfo",
        focus: "ImageInfo",
        path: "/ImageInfo",
        img: "",
        imgFocus: "",
        children: [],
      },
      {
        name: "機台點擊資料",
        lv: "ClickInfo",
        focus: "ClickInfo",
        path: "/ClickInfo",
        img: "",
        imgFocus: "",
        children: [],
      },
      {
        name: "拍貼機數據",
        lv: "StickerData",
        focus: "StickerData",
        path: "/StickerData",
        img: "",
        imgFocus: "",
        children: [],
      },
    ],
  },
  {
    name: "交通資訊",
    lv: "TrafficInfo", //後端權限的參數名稱
    focus: "TrafficInfo", //是否被focus的參數
    path: "/TrafficInfo",
    img: "",
    imgFocus: "",
    children: [],
  },
  {
    name: "顧客服務",
    lv: "CustomerService", //後端權限的參數名稱
    focus: "CustomerService", //是否被focus的參數
    path: "/CustomerService",
    img: "",
    imgFocus: "",
    children: [],
  },
  {
    name: "輪播管理",
    lv: "BannerManage", //後端權限的參數名稱
    focus: "BannerManage", //是否被focus的參數
    path: "/BannerManage",
    img: "",
    imgFocus: "",
    children: [],
  },
  {
    name: "會員專區",
    lv: "MemberArea", //後端權限的參數名稱
    focus: "MemberArea", //是否被focus的參數
    path: "/MemberArea",
    img: "",
    imgFocus: "",
    children: [],
  },
]);

/**
 * 要呈現藍底白字的分頁名稱
 *  有些按鈕即使到其他頁面，還是要呈現藍底白字
 *  分頁路徑
 *  有些導覽列沒顯示的分頁，導覽列也要被hover。
 */

const clickNav = (navData) => {
  if (!navData.children.length) {
    activeNavName.value = navData.lv
    router.push(navData.path);
  } else {
    if (activeNavName.value === navData.lv) {
      activeNavName.value = "";
    } else {
      activeNavName.value = navData.lv;
    }
  }
};

/**
 * 控制 navbar 的 CSS 樣式
 * 
 * 包含子層的 nav 變色條件：( 其中任一達成 => 變色 )
 * 1. 當前的頁面是自己子層的元件 ( 撈取當前路徑判斷 )
 * 2. 當前用戶點擊到自己的按鈕
 * 
 * 不包含子層的 nav 變色條件：
 * 1. 當前路由與自己相同
 */ 
const hasChildNavActive = (main) => {

  const children = main.children.map((e) => {
    return e.path;
  });

  if (main.children.length !== 0 && activeNavName.value === main.lv || children.includes(route.fullPath)) {
    return 'has-child_active';
  } else if (main.children.length === 0 && route.fullPath.includes(main.path)) {
    return 'active';
  } else {
    return false
  }
};

watch(route, (route) => {}, { immediate: true });

watch(focusPath, (path) => {
  // console.log("active的路徑", path);
});

onMounted(() => {
  focusPath.value = "/ImageInfo";
});
</script>
<template>
  <ul class="wrapper bg-blueLight">
    <li class="wrapper-nav">
      <div v-for="main in navbarList" :key="main">
        <button class="nav" :class="hasChildNavActive(main)" @click="clickNav(main)">
          <div>
            {{ main.name }}
          </div>
          <div class="arrow_icon ml-[10px]" v-if="main.children.length">
            <SVGCustomArrow :style="{ rotate: activeNavName === main.lv ? '0deg' : '-90deg', transition: 'rotate 0.3s' }" :color="activeNavName === main.lv ? '#63A7C8' : '#8A8A8A'" />
          </div>
        </button>
        <ul v-for="child in main.children" v-if="activeNavName === main.lv">
          <li class="nav_child" :class="route.fullPath === child.path ?'active':''">
            <router-link class="child_link" :to="child.path">
              {{ child.name }}
            </router-link>
          </li>
        </ul>
      </div>
    </li>

  </ul>
</template>

<style scoped lang="scss">
.wrapper {
  width: 220px;
  height: calc(100vh - 100px);
  padding: 25px 15px 18px 15px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #8a8a8a;
}
.wrapper-nav {
  display: flex;
  flex-direction: column;
  font-size: 18px;
  row-gap: 16px;
  cursor: pointer;
  .nav {
    width: 100%;
    height: 40px;
    display: flex;
    align-items: center;
    padding-left: 5px;
    border-radius: 8px;
    font-size: 18px;
    .arrow_icon {
      height: 27px;
      display: flex;
      align-items: center;
    }
  }

  .nav_child {
    display: flex;
    margin-top: 10px;
    border-radius: 8px;
    padding-left: 15px;
    
    .child_link {
      width: 100%;
      display: flex;
      align-items: center;
      height: 40px;
      color: #8a8a8a;
    }
  }
  .main {
    display: flex;
    align-items: center;
    column-gap: 10px;
    color: #8a8a8a;
  }
}
.active {
  color: white;
  background-color: #63a7c8;
  & .child_link {
    color: white !important;
  }
}

.has-child_active {
  color: #63a7c8;
}
</style>
