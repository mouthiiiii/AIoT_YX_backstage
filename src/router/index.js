import {
  createRouter,
  createWebHashHistory,
} from "vue-router";
import { postVerifytoken } from "../api/apiApp";

const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior(to, from, savedPosition) {
    //進到頁面都會回到頂端
    return { top: 0, behavior: "smooth" };
  },
  routes: [
    {
      //找不到網頁時，導回首頁
      path: "/:pathMatch(.*)*",
      name: "NotFound",
      redirect: {
        name: "Login",
        component: () => import("../views/Login.vue"),
      },
    },
    {
      path: "/Login",
      name: "Login",
      component: () => import("../views/Login.vue"),
    },
    {
      path: "/Home",
      name: "Home",
      component: () => import("../views/Home.vue")
    },
    {
      path: "/News",
      name: "News",
      component: () => import("../views/News.vue"),
      children: [
        {
          path: "",
          name: "NewsAdd",
          component: () => import("../views/news_inner/NewsAdd.vue")
        },
        {
          path: "NewsSort",
          name: "NewsSort",
          component: () => import("../views/news_inner/NewsSort.vue"),
        },
      ]
    },
    {
      path: "/BrandInfo",
      name: "BrandInfo",
      component: () => import ("../views/BrandInfo.vue")
    },
    {
      path: "/MapUpload",
      name: "MapUpload",
      component: () => import ("../views/MapUpload.vue")
    },
    {
      path: "/ImageInfo",
      name: "ImageInfo",
      component: () => import("../views/ImageInfo.vue"),
    },
    {
      path: "/ClickInfo",
      name: "ClickInfo",
      component: () => import("../views/ClickInfo.vue"),
    },
    {
      path: "/StickerData",
      name: "StickerData",
      component: () => import("../views/StickerData.vue")
    },
    {
      path: "/TrafficInfo",
      name: "TrafficInfo",
      component: () => import("../views/TrafficInfo.vue"),
    },
    {
      path: "/CustomerService",
      name: "CustomerService",
      component: () => import("../views/CustomerService.vue"),
    },
    {
      path: "/BannerManage",
      name: "BannerManage",
      component: () => import("../views/BannerManage.vue"),
    },
    {
      path: "/MemberArea",
      name: "MemberArea",
      component: () => import("../views/MemberArea.vue"),
      children: [
        {
          path: "",
          name: "MemberAreaAdd",
          component: () => import("../views/member_area/MemberAreaAdd.vue")
        },
        {
          path: "MemberAreaSort",
          name: "MemberAreaSort",
          component: () => import("../views/member_area/MemberAreaSort.vue"),
        },
      ]
    },
  ],
});

async function returnCheckToken() {
  const token = localStorage.getItem("token") || "";
  try {
    await postVerifytoken({
      'access-token': token
    })
    return true;
  } catch(error) {
    console.error(error)
    return false;
  }
}

router.beforeEach(async(to, from) => {
  console.log("to", to.path);
  if(to.path === "/Login") {
    return true;
  }
  const hasAvailableToken = await returnCheckToken();
  if(!hasAvailableToken) {
    return { name: "Login" };
  }
  return true
})



export default router;
