<script setup>
import { onMounted, ref, watch } from "vue";
import { useToast } from "primevue/usetoast";

import QrcodeVue from "qrcode.vue";
import Select from "../components/Select.vue";
import Pagination from "../components/Pagination.vue";
import SlotList from "../components/SlotList.vue";

import InputOption from "../components/ListOption/InputOption.vue";
import TextAreaOption from "../components/ListOption/TextAreaOption.vue";
import SelectOption from "../components/ListOption/SelectOption.vue";
import Dialog from "../components/Dialog/Dialog.vue";
import UploadOption from "../components/ListOption/UploadOption.vue";
import UploadPluralOption from "../components/ListOption/UploadPluralOption.vue";
import SwiperBasic from "../components/Slide/SwiperBasic.vue";

import magnifier from "../assets/magnifier.svg";
import camera from "../assets/camera.svg";
import eye from "../assets/eye.svg";
import SVGCross from "../assets/SVGCross.vue";

import {
  postUploadBrand,
  postListBrands,
  getGetAllTags,
  postBrandInformation,
  postDeleteBrand,
  postGetBrandTags,
} from "../api/apiBrandInfo";
import { postUploadCamera } from "../api/apiApp";
import { useBrandStore } from "../store/brand/brandStore";

const brandStore = useBrandStore();
const toast = useToast();

const categoryList = [
  "所有品牌",
  "女性商品",
  "男性商品",
  "美食餐飲",
  "服飾配件",
  "運動/戶外",
  "童裝/玩具",
  "休閒育樂",
  "居家生活",
  "生活便利",
  "設計傢俱",
];
const floorList = ["全部", "B1", "1F", "2F", "3F", "4F"];
const buildingList = ["全部", "A棟", "B棟", "C棟", "D棟"];
const optionCategoryList = [
  "女性商品",
  "男性商品",
  "美食餐飲",
  "服飾配件",
  "運動/戶外",
  "童裝/玩具",
  "休閒育樂",
  "居家生活",
  "生活便利",
  "設計傢俱",
];
const optionFloorList = ["", "B1", "1F", "2F", "3F", "4F"];
const optionBuildingList = ["", "A棟", "B棟", "C棟", "D棟"];
const foodList = ["主題餐廳", "美味小吃", "甜品/飲品", "輕食/速食"];
const productList = [
  "所有標籤",
  "女性商品",
  "男性商品",
  "美食餐飲",
  "服飾配件",
  "運動/戶外",
  "童裝/玩具",
  "休閒育樂",
  "居家生活",
  "生活便利",
  "設計傢俱",
];

const tagSearch = ref("");

const tagList = ref([]);

const slotList = ref([]);
const activeSlot = ref(""); // 正在顯示的資料標題

const pageTotal = ref(1);
const initParams = ref("");

const slotFilterCategory = ref("所有品牌");

const slotFilterFloor = ref(null);
const slotFilterBuilding = ref(null);
const slotSearchFilter = ref(""); // 消息名單搜尋框的值

const isFoodCategoryActive = ref(false); // 品牌類別是餐飲

const isPreviewing = ref(false); // 正在預覽

const isSelecting = ref(false); // 正在選擇標籤

const logoImage = ref(); // logo圖放置變數

const task_type = ref(0); // 決定上傳資料的模式 0:新增；1:修改

const isUploading = ref(false); // 是否處遇上傳中的狀態

// 選擇標籤變數 START
const isRequired = ref(false);
const isRequiredDone = ref(false); // 選擇表單必填已完成
const requiredTagList = ref([]);
const tagBox = ref([]); // 彈窗標籤堆放陣列
const tagBoxTemporarily = ref([]); // 堆放暫時標籤陣列，EX：必填選項 TAG 前往下一步後無法刪除
const categoryTagList = ref([]); // 品牌標籤堆放陣列 (已在彈窗中儲存)
const productCategory = ref("");
// 選擇標籤變數 END

const validation = ref([]); // 儲存前驗證

const defaultData = ref({
  brand_name: "",
  floor: "",
  building: "",
  category: "",
  sub_category: "",
  tel: "",
  web: "",
  book: "",
  logo: {
    name: "",
    url: "",
  },
  photos: {
    name: [],
    url: [],
  },
  detail: "",
});

const data = ref({
  brand_name: "",
  floor: "",
  building: "",
  category: "",
  sub_category: "",
  tel: "",
  web: "",
  book: "",
  logo: {
    name: "",
    url: "",
  },
  photos: {
    name: [],
    url: [],
  },
  detail: "",
});

async function apiPostListBrands(page) {
  try {
    const response = await postListBrands({
      floor: slotFilterFloor.value,
      category: slotFilterCategory.value,
      building: slotFilterBuilding.value,
      search: slotSearchFilter.value || "all",
    });
    pageTotal.value = Math.ceil(response.data.length / 7);
    if (page) {
      // page = 1
      for (let i = (page - 1) * 7; i < page * 7; i++) {
        if (response.data[i]) {
          slotList.value[i % 7] = {
            name: response.data[i].brand_name,
          };
        }
      }
    } else {
    }
  } catch (error) {
    console.error(error);
  }
}

async function apiGetGetAllTags(category, search) {
  try {
    const response = await getGetAllTags({
      category: category,
      search: search,
    });
    requiredTagList.value = [
      {
        name: "性別",
        list: response.data.gender,
      },
      {
        name: "年齡",
        list: response.data.age,
      },
    ];
    tagList.value = response.data.brands;
  } catch (error) {
    console.error(error);
  }
}

async function apiPostDeleteBrand(brand_name) {
  try {
    const response = await postDeleteBrand({
      brand_name: brand_name,
    });
    toast.add({
      severity: "warn",
      summary: "刪除成功!",
      life: 10000,
    });
    console.log(response.data);
  } catch (error) {
    toast.add({
      severity: "error",
      summary: "刪除失敗!",
      life: 10000,
    });
    console.error(error);
  }
}

async function apiPostGetBrandTags(brand_name) {
  try {
    const response = await postGetBrandTags({
      brand_name: brand_name,
    });
    categoryTagList.value = [
      ...response.data.age,
      ...response.data.gender,
      ...response.data.necessary,
      ...response.data.brands,
    ];
  } catch (error) {
    console.error(error);
  }
}

async function apiPostUploadCamera(base64_img) {
  const Data = new FormData();
  Data.append("base64_img", base64_img);
  try {
    const response = await postUploadCamera(Data);
    return response.data;
  } catch (error) {
    console.error(error);
  }
}

function emitActivePage(page) {
  slotList.value = [];
  apiPostListBrands(page);
}

function emitGetCategory(e) {
  slotFilterCategory.value = e;
  slotList.value = [];
  initParams.value = "init";
  apiPostListBrands(1);
}

function emitGetFloor(e) {
  if (e === "全部") {
    slotFilterFloor.value = null;
  } else {
    slotFilterFloor.value = e;
  }

  slotList.value = [];
  initParams.value = "init";
  apiPostListBrands(1);
}

function emitGetBuilding(e) {
  if (e === "全部") {
    slotFilterBuilding.value = null;
  } else {
    slotFilterBuilding.value = e;
  }
  slotList.value = [];
  initParams.value = "init";
  apiPostListBrands(1);
}

function emitNewSlot() {
  brandStore.resetData();
  brandStore.setTaskType(0);
}

function emitGetSlot(slot) {
  activeSlot.value = slot.name;
  apiPostGetBrandTags(slot.name);
  brandStore.setData(slot.name);
  brandStore.setTaskType(1);
}

function emitDeleteSlot(brand_name) {
  apiPostDeleteBrand(brand_name);
  brandStore.resetData();
  brandStore.setTaskType(0);

  setTimeout(() => {
    slotList.value = [];
    initParams.value = "init";
    apiPostListBrands(1);
  }, 100);
}

function getBrandName(name) {
  brandStore.changeData("brand_name", name);
}

function getFloorValue(floor) {
  brandStore.changeData("floor", floor);
}

function getBuildingValue(building) {
  brandStore.changeData("building", building);
}

function getCategoryValue(category) {
  console.log(category);
  if (category === "美食餐飲") {
    isFoodCategoryActive.value = true;
    brandStore.changeData("sub_category", "主題餐廳");
  } else {
    isFoodCategoryActive.value = false;
    brandStore.changeData("sub_category", "");
  }
  brandStore.changeData("category", category);
}

function getFoodValue(food) {
  brandStore.changeData("sub_category", food);
}

function getLogoImg(logo) {
  // data.value.logo.name = logo.name;
  if (logo && logo instanceof File) {
    // File to Image
    const reader = new FileReader();
    reader.onload = async (e) => {
      brandStore.changeData("logo", {
        name: logo.name,
        url: await apiPostUploadCamera(e.target.result),
      });
    };
    reader.readAsDataURL(logo);
  }
}

function getCoverImg(cover) {
  brandStore.changeData("photos", {
    name: [],
    url: [],
  });
  cover.forEach((e) => {
    brandStore.changeData("photos", {
      name: [...brandStore.data.photos.value.name, e.name],
      url: brandStore.data.photos.value.url,
    });
    console.log(e,e.file && e.file instanceof File)
    if (e.file && e.file instanceof File) {
      // File to Image
      const reader = new FileReader();
      reader.onload = async (e) => {
        await apiPostUploadCamera(e.target.result).then((element) => {
          brandStore.changeData("photos", {
            name: brandStore.data.photos.value.name,
            url: [...brandStore.data.photos.value.url, element],
          });
          console.log(brandStore.data.photos.value)
        });
      };
      reader.readAsDataURL(e.file);
    } else {
      brandStore.changeData("photos", {
        name: brandStore.data.photos.value.name,
        url: [...brandStore.data.photos.value.url, e.file]
      })
    }
    
  });
}

function getOfficialValue(web) {
  brandStore.changeData("web", web);
}

function getBookingValue(book) {
  console.log(book);
  brandStore.changeData("book", book);
}

function getPhoneValue(tel) {
  brandStore.changeData("tel", tel);
}

function getIntroValue(detail) {
  brandStore.changeData("detail", detail);
}

// 選擇標籤操作 START
function openSelectModal() {
  isSelecting.value = true;
  tagBox.value = [...categoryTagList.value];
  checkRequired();
}

function closeSelectModal() {
  isSelecting.value = false;
  tagBox.value = [];
  tagBoxTemporarily.value = [];
  isRequiredDone.value = false;
}

function checkRequired() {
  // 檢查必填選項有沒有填完
  let allTrue = true;

  requiredTagList.value.forEach((event) => {
    let hasTrue = false;

    event.list.forEach((e) => {
      if (tagBox.value.includes(e)) {
        hasTrue = true;
      }
    });

    if (!hasTrue) {
      allTrue = false;
    }
  });

  isRequired.value = allTrue;
}

function backToRequired() {
  // 上一步
  tagBox.value = [...tagBoxTemporarily.value, ...tagBox.value];
  tagBoxTemporarily.value = [];
  isRequiredDone.value = false;
  checkRequired();
}

function saveTemporarilyTag() {
  // 下一步
  // 只存必填
  requiredTagList.value.forEach((item) => {
    // 遍歷 tagBox.value 中的每個 tag
    tagBox.value.forEach((tag) => {
      if (item.list.includes(tag)) {
        tagBoxTemporarily.value.push(tag);
        tagBox.value = tagBox.value.filter((item) => {
          return item !== tag;
        });
      }
    });
  });
  isRequiredDone.value = true;
}

function getTagCategory(e) {
  // 取得 select 分類
  productCategory.value = e;
  apiGetGetAllTags(productCategory.value, tagSearch.value);
}

function selectTag(e) {
  tagBox.value.push(e);
  checkRequired();
}

function deleteTag(e) {
  tagBox.value = tagBox.value.filter((item) => item !== e);
  checkRequired();
}

function saveTag() {
  categoryTagList.value = [...tagBoxTemporarily.value, ...tagBox.value];
  closeSelectModal();
}

// 選擇標籤操作 END
function openPreviewModal() {
  isPreviewing.value = true;
}

function closePreviewModal() {
  isPreviewing.value = false;
}

async function save() {
  let tag = {
    gender: [],
    age: [],
    necessary: [],
    brands: [],
  };
  requiredTagList.value[0].list.forEach((e) => {
    if (categoryTagList.value.includes(e)) {
      tag.gender.push(e);
    }
  });
  requiredTagList.value[1].list.forEach((e) => {
    if (categoryTagList.value.includes(e)) {
      tag.age.push(e);
    }
  });

  tag.brands = categoryTagList.value.filter(
    (e) => !tag.gender.includes(e) && !tag.age.includes(e)
  );
  if (brandStore.task_type === 1) {
    try {
      await postDeleteBrand({
        brand_name: activeSlot.value,
      });
    } catch (error) {
      console.error(error);
    }
  }
  brandStore.uploadData(
    tag,
    () => {
      toast.add({
        severity: "success",
        summary: "儲存成功!",
        life: 10000,
      });
      brandStore.resetData();
      slotList.value = [];
      initParams.value = "init";
      apiPostListBrands(1);
    },
    (e) => {
      validation.value = e;
    }
  );
}

onMounted(() => {
  apiGetGetAllTags("所有標籤");
  apiPostListBrands(1);
});

watch(tagSearch, (newValue) => {
  console.log(newValue);
  apiGetGetAllTags(productCategory.value, newValue);
});

watch(slotSearchFilter, () => {
  slotList.value = [];
  initParams.value = "init";
  apiPostListBrands(1);
});
</script>
<template>
  <section class="brand_info">
    <div class="flex items-center justify-between h-[40px] mr-[30px]">
      <div class="subject">品牌資料</div>
    </div>

    <Dialog
      :infoHeight="'570px'"
      @closeModal="closePreviewModal"
      v-if="isPreviewing"
    >
      <div class="dialog-preview">
        <div class="link">
          <div class="official mr-[20px]" v-if="brandStore.data.web.value">
            <div>官網連結</div>
            <div class="flex justify-center">
              <qrcode-vue
                :value="brandStore.data.web.value"
                :size="45"
                level="H"
                foreground="#FFFFFF"
                background="transparent"
              />
            </div>
          </div>
          <div class="booking" v-if="brandStore.data.book.value">
            <div>訂位連結</div>
            <div class="flex justify-center">
              <qrcode-vue
                :value="brandStore.data.book.value"
                :size="45"
                level="H"
                foreground="#FFFFFF"
                background="transparent"
              />
            </div>
          </div>
        </div>
        <div class="preview-header">
          <SwiperBasic :slideList="brandStore.data.photos.value.url" />
        </div>
        <div class="preview-content">
          <div class="flex justify-between">
            <div class="content-info">
              <div class="title">{{ brandStore.data.brand_name.value }}</div>
              <ul>
                <li>
                  <div class="subtitle">樓層棟別</div>
                  <div>
                    {{ brandStore.data.floor.value }}
                    <span v-if="brandStore.data.building.value">
                      / {{ brandStore.data.building.value }}</span
                    >
                  </div>
                </li>
                <li>
                  <div class="subtitle">品牌類別</div>
                  <div>
                    {{ brandStore.data.category.value }}
                    <span v-if="brandStore.data.sub_category.value"
                      >/ {{ brandStore.data.sub_category.value }}
                    </span>
                  </div>
                </li>
                <li>
                  <div class="subtitle">商家電話</div>
                  <div>{{ brandStore.data.tel.value }}</div>
                </li>
              </ul>
            </div>
            <div>
              <img
                class="h-[110px]"
                :src="brandStore.data.logo.value.url"
                alt=""
              />
            </div>
          </div>
          <div class="detail mt-[20px] mb-[120px]">
            {{ brandStore.data.detail.value }}
          </div>
        </div>
      </div>
    </Dialog>
    <Dialog
      :contentStyle="{
        width: '850px',
        height: 'auto',
      }"
      :infoHeight="'700px'"
      @closeModal="closeSelectModal"
      v-if="isSelecting"
    >
      <div class="dialog-tag">
        <div class="tag-header" v-if="!isRequiredDone">
          <div class="title">客群標籤</div>
        </div>
        <div class="tag-content" v-if="!isRequiredDone">
          <div class="tag-wrapper h-[400px]">
            <div class="mb-[20px]" v-for="requiredTag in requiredTagList">
              <div class="subtitle">
                {{ requiredTag.name }}
                <span class="required">*必選一項</span>
              </div>
              <ul>
                <li v-for="tag in requiredTag.list">
                  <button
                    :class="{
                      disable_style: tagBox.includes(tag),
                    }"
                    type="button"
                    @click="selectTag(tag)"
                    :disabled="tagBox.includes(tag)"
                  >
                    {{ tag }}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="tag-header" v-if="isRequiredDone">
          <div class="title">產品標籤</div>
          <div class="filter">
            <Select
              class="w-[250px]"
              :list="productList"
              :dropArrowColor="'#71AFB6'"
              :optionWidth="'250px'"
              @getSelectValue="getTagCategory"
            />
            <div class="input">
              <img :src="magnifier" alt="" />
              <input
                type="text"
                v-model="tagSearch"
                placeholder="搜尋名單名稱"
              />
            </div>
          </div>
        </div>
        <div class="tag-content" v-if="isRequiredDone">
          <div class="tag-wrapper h-[340px]">
            <ul>
              <li v-for="tag in tagList">
                <button
                  :class="{
                    disable_style: tagBox.includes(tag),
                  }"
                  type="button"
                  @click="selectTag(tag)"
                  :disabled="tagBox.includes(tag)"
                >
                  {{ tag }}
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div class="tag-footer">
          <div class="result-wrapper">
            <div class="flex">
              <div>已選取</div>
              <div class="selected-total ml-[5px]">{{ tagBox.length }}</div>
            </div>
            <div class="selected-box">
              <ul>
                <li v-for="tag in tagBoxTemporarily">{{ tag }}</li>
                <li v-for="tag in tagBox">
                  {{ tag }}
                  <button
                    class="ml-[5px]"
                    type="button"
                    @click="deleteTag(tag)"
                  >
                    <SVGCross :color="'#C4C4C4'" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div class="flex justify-end mt-[20px]">
            <button
              class="btn-light w-[96px] mr-[20px]"
              type="button"
              v-if="!isRequiredDone"
              @click="closeSelectModal"
            >
              取消
            </button>
            <button
              class="btn-light w-[114px] mr-[20px]"
              type="button"
              v-if="isRequiredDone"
              @click="backToRequired"
            >
              上一步
            </button>
            <button
              class="btn-mix w-[114px]"
              :class="{ btn_lock: !isRequired }"
              type="button"
              v-if="!isRequiredDone"
              @click="saveTemporarilyTag"
              :disabled="!isRequired"
            >
              下一步
            </button>
            <button
              class="btn-mix w-[96px]"
              type="button"
              @click="saveTag"
              v-if="isRequiredDone"
            >
              確定
            </button>
          </div>
        </div>
      </div>
    </Dialog>
    <div class="card">
      <div class="card-wrapper h-[283px]">
        <div class="header">
          <div class="title">品牌清單</div>
          <div class="flex justify-between">
            <div class="flex">
              <Select
                class="w-[250px] mr-[20px]"
                :list="categoryList"
                :dropArrowColor="'#71AFB6'"
                :optionWidth="'250px'"
                @getSelectValue="emitGetCategory"
              />
              <Select
                class="w-[100px] mr-[20px]"
                :list="floorList"
                :dropArrowColor="'#71AFB6'"
                :optionWidth="'100px'"
                @getSelectValue="emitGetFloor"
              />
              <Select
                class="w-[100px]"
                :list="buildingList"
                :dropArrowColor="'#71AFB6'"
                :optionWidth="'100px'"
                @getSelectValue="emitGetBuilding"
              />
            </div>
            <div class="flex">
              <div class="input">
                <img :src="magnifier" alt="" />
                <input
                  type="text"
                  v-model="slotSearchFilter"
                  placeholder="搜尋名單名稱"
                />
              </div>
              <Pagination
                :total="pageTotal"
                :initParams="initParams"
                @emitActivePage="emitActivePage"
              />
            </div>
          </div>
          <SlotList
            :slotList="slotList"
            :model="brandStore.task_type"
            @newData="emitNewSlot"
            @getSlot="emitGetSlot"
            @deleteSlot="emitDeleteSlot"
          />
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-wrapper">
        <div class="header">
          <div class="title">
            資料上傳
            <span class="ml-[8px] mt-[-10px]" style="color: #ff0000">*</span>
            <span style="color: #575757">為必填欄位</span>
          </div>
        </div>
        <ul class="content-upload">
          <li>
            <div class="option">
              品牌名稱
              <span class="ml-[3px] mt-[-10px]" style="color: #ff0000">*</span>
            </div>
            <InputOption
              class="value"
              :defaultInput="brandStore.data.brand_name.value"
              :required="{
                enable: validation.includes('brand_name'),
                remind: '請輸入品牌名稱',
              }"
              @getInputValue="getBrandName"
              @click="validation = []"
            />
          </li>
          <li>
            <div class="option">
              樓層棟別<span class="ml-[3px] mt-[-10px]" style="color: #ff0000"
                >*</span
              >
            </div>
            <div class="value flex justify-between">
              <SelectOption
                class="w-[100%]"
                :defaultSelect="brandStore.data.floor.value"
                :list="optionFloorList"
                :dropArrowColor="'#71AFB6'"
                :optionWidth="'100%'"
                :required="{
                  enable: validation.includes('floor'),
                  remind: '請選取樓層',
                }"
                @getSelectValue="getFloorValue"
                @click="validation = []"
              />
              <SelectOption
                class="w-[100%] ml-[20px]"
                :defaultSelect="brandStore.data.building.value"
                :list="optionBuildingList"
                :dropArrowColor="'#71AFB6'"
                :optionWidth="'100%'"
                @getSelectValue="getBuildingValue"
              />
            </div>
          </li>
          <li>
            <div class="option">
              品牌類別<span class="ml-[3px] mt-[-10px]" style="color: #ff0000"
                >*</span
              >
            </div>
            <div class="value flex justify-between">
              <SelectOption
                class="w-[100%]"
                :defaultSelect="brandStore.data.category.value"
                :list="optionCategoryList"
                :dropArrowColor="'#71AFB6'"
                :optionWidth="'100%'"
                :required="{
                  enable: validation.includes('category'),
                  remind: '請選取品牌類別',
                }"
                @getSelectValue="getCategoryValue"
                @click="validation = []"
              />
              <SelectOption
                class="w-[100%] ml-[20px]"
                :defaultSelect="brandStore.data.sub_category.value"
                :list="foodList"
                :dropArrowColor="'#71AFB6'"
                :optionWidth="'100%'"
                :required="{
                  enable: validation.includes('sub_category'),
                  remind: '請選取美食分類',
                }"
                @getSelectValue="getFoodValue"
                @click="validation = []"
                v-show="isFoodCategoryActive"
              />
            </div>
          </li>
          <li>
            <div class="option">
              Logo圖<span class="ml-[3px] mt-[-10px]" style="color: #ff0000"
                >*</span
              >
            </div>
            <UploadOption
              class="value"
              :defaultFile="brandStore.data.logo.value.name"
              :uploadLimit="'寬度400px高度300px'"
              :required="{
                enable: validation.includes('logo'),
                remind: '請上傳圖片',
              }"
              @getUploadFile="getLogoImg"
              @click="validation.logo = false"
            />
          </li>
          <li>
            <div class="option">形象圖</div>
            <UploadPluralOption
              class="value"
              :defaultFile="brandStore.data.photos.value"
              :uploadLimit="'寬度1920px高度1080px'"
              @getUploadFile="getCoverImg"
            />
          </li>
          <li>
            <div class="option">官網連結</div>
            <InputOption
              class="value"
              :defaultInput="brandStore.data.web.value"
              @getInputValue="getOfficialValue"
            />
          </li>
          <li v-show="isFoodCategoryActive">
            <div class="option">訂位連結</div>
            <InputOption
              class="value"
              :defaultInput="brandStore.data.book.value"
              @getInputValue="getBookingValue"
            />
          </li>
          <li>
            <div class="option">商家電話</div>
            <InputOption
              class="value"
              :defaultInput="brandStore.data.tel.value"
              @getInputValue="getPhoneValue"
            />
          </li>
          <li>
            <div class="option">品牌介紹</div>
            <TextAreaOption
              class="value"
              :defaultTextarea="brandStore.data.detail.value"
              @getTextareaValue="getIntroValue"
            />
          </li>
        </ul>
      </div>
      <div class="card-wrapper">
        <div class="header flex justify-between">
          <div class="title">品牌標籤</div>
          <button
            class="btn-mix w-[132px]"
            type="button"
            @click="openSelectModal"
          >
            選擇標籤
          </button>
        </div>
        <div class="content-tag">
          <ul>
            <li v-for="categoryTag in categoryTagList">{{ categoryTag }}</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer">
      <button
        class="btn-light w-[160px]"
        type="button"
        @click="openPreviewModal"
      >
        <img :src="eye" alt="" />
        <div>預覽模板</div>
      </button>
      <button
        class="btn-mix w-[124px]"
        type="button"
        @click="save"
        :disabled="isUploading"
      >
        <img :src="camera" alt="" />
        <div v-if="!task_type">建立</div>
        <div v-if="task_type">儲存</div>
      </button>
    </div>
  </section>
</template>
<style lang="scss" scoped>
.dialog-preview {
  padding: 20px;
  .link {
    position: absolute;
    right: 20px;
    bottom: 50px;
    display: flex;
    font-family: GenSenRounded;
    font-weight: 700;
    font-size: 12px;
    color: #ffffff;
    .official {
      width: 57px;
      height: 73px;
      border-radius: 4.5px;
      white-space: nowrap;
      padding: 4.5px;
      background-color: #a17d3f;
      box-shadow: -1.5px 1.5px 5.99px 0px #00000040;
    }
    .booking {
      width: 57px;
      height: 73px;
      border-radius: 4.5px;
      padding: 4.5px;
      background-color: #a17d3f;
      box-shadow: -1.5px 1.5px 5.99px 0px #00000040;
    }
  }
  .preview-header {
    text-align: start;
    font-family: GenSenRounded;
    border-bottom: 0.75px solid #cdcdcd;
    padding-bottom: 20px;
    img {
      width: 100%;
      border-radius: 4.5px;
    }
  }
  .preview-content {
    margin-top: 20px;
    .content-info {
      font-family: GenSenRounded;
      .title {
        font-weight: 700;
        color: #303030;
        font-size: 18px;
        text-align: start;
      }
      ul {
        li {
          display: flex;
          font-weight: 500;
          font-size: 12px;
          color: #303030;
          .subtitle {
            font-weight: 700;
            font-size: 12px;
            color: #a17d3f;
            margin-right: 10px;
          }
        }
      }
    }
    .detail {
      font-size: 12px;
      white-space: pre-wrap;
    }
  }
}
.dialog-tag {
  padding: 20px;
  text-align: start;
  height: 100%;
  .tag-header {
    .title {
      font-size: 18px;
      color: #71afb6;
      margin-bottom: 20px;
    }
    .filter {
      display: flex;
      justify-content: space-between;
      margin-bottom: 20px;
      .input {
        width: 250px;
        height: 40px;
        border: 1px solid #c4c4c4;
        border-radius: 10px;
        display: flex;
        align-items: center;
        img {
          margin-right: 10px;
          margin-left: 15px;
        }
        input {
          width: 140px;
          &::placeholder {
            font-size: 18px;
            color: #c4c4c4;
          }
        }
      }
    }
  }
  .tag-content {
    .tag-wrapper {
      overflow-y: auto;
      &::-webkit-scrollbar {
        width: 4px;
      }
      &::-webkit-scrollbar-track {
        margin-top: 10px;
        margin-bottom: 10px;
      }
      .subtitle {
        font-family: Noto Sans TC Medium;
        font-size: 18px;
        color: #575757;
        display: flex;
        align-items: center;
        .required {
          font-size: 14px;
          color: #fb0a0a;
          margin-left: 5px;
        }
      }
      ul {
        li {
          display: inline-block;
          button {
            border: 1px solid #c4c4c4;
            width: fit-content;
            height: 36px;
            border-radius: 10px;
            padding-top: 5px;
            padding-bottom: 5px;
            padding-left: 15px;
            padding-right: 15px;
            font-size: 18px;
            color: #575757;
            margin: 5px;

            &:hover {
              background-color: #eaf3f4;
            }

            &:first-of-type {
              margin-left: 0;
            }
          }
          .disable_style {
            background-color: #eeeeee !important;
            color: #c4c4c4;
            border-width: 0;
            width: calc(fit-content + 2px);
            height: 38px;
            box-sizing: border-box;
          }
        }
      }
    }
  }
  .tag-footer {
    border-top: 1px solid #c4c4c4;
    min-height: 210px;
    .result-wrapper {
      font-size: 18px;
      color: #575757;
      padding-top: 20px;

      .selected-total {
        color: #71afb6;
      }
      .selected-box {
        border: 1px solid #c4c4c4;
        width: 100%;
        padding-right: 8px;
        height: 96px;
        border-radius: 10px;
        margin-top: 10px;

        ul {
          height: 96px;
          overflow-y: auto;
          &::-webkit-scrollbar {
            width: 4px;
          }
          &::-webkit-scrollbar-track {
            margin-top: 10px;
            margin-bottom: 10px;
          }
          li {
            display: inline-block;
            border: 1px solid #c4c4c4;
            width: fit-content;
            height: 36px;
            border-radius: 10px;
            padding-top: 5px;
            padding-bottom: 5px;
            padding-left: 15px;
            padding-right: 15px;
            font-size: 18px;
            color: #575757;
            margin-top: 8px;
            margin-left: 10px;
          }
        }
      }
    }
    button {
      border-radius: 5px;
    }
    .btn_lock {
      background: linear-gradient(to right, #daedf0 0%, #b8d7da);
    }
  }
}
.header {
  .title {
    display: flex;
    align-items: center;
    height: 40px;
    font-size: 18px;
    color: #71afb6;
    margin-bottom: 15px;
    margin-right: 25px;
    .remark {
      color: #c4c4c4;
    }
  }
  .input {
    width: 250px;
    height: 40px;
    border: 1px solid #c4c4c4;
    border-radius: 10px;
    display: flex;
    align-items: center;
    margin-right: 25px;
    img {
      margin-right: 10px;
      margin-left: 15px;
    }
    input {
      width: 140px;
      &::placeholder {
        font-size: 18px;
        color: #c4c4c4;
      }
    }
  }
  .content-slot {
    margin-top: 20px;
    margin-bottom: -20px;
    .slot {
      display: inline-block;
      margin-right: 20px;
      margin-bottom: 20px;
      width: calc(25% - 15px);
      height: 40px;
      border: 2px dashed #71afb6;
      border-radius: 10px;
      &:nth-of-type(4n) {
        margin-right: 0;
      }
    }
  }
}

.content-upload {
  li {
    display: flex;
    margin-bottom: 24px;
    .option {
      width: 72px;
      box-sizing: border-box;
      font-size: 18px;
      color: #575757;
      height: 40px;
      display: flex;
      align-items: center;
      margin-right: 24px;
      white-space: nowrap;
    }
    .value {
      width: calc(100% - 96px);
    }
    &:last-of-type {
      margin-bottom: 0;
    }
  }
}
.content-tag {
  border: 1px solid #c4c4c4;
  border-radius: 10px;
  padding-right: 8px;

  ul {
    height: 107px;
    overflow-y: auto;
    padding-bottom: 10px;
    padding-left: 16px;

    &::-webkit-scrollbar {
      width: 4px;
    }
    &::-webkit-scrollbar-track {
      margin-top: 10px;
      margin-bottom: 10px;
    }
    li {
      display: inline-block;
      height: 36px;
      border: 1px solid #c4c4c4;
      border-radius: 10px;
      padding-top: 5px;
      padding-bottom: 5px;
      padding-left: 15px;
      padding-right: 15px;
      margin-top: 10px;
      margin-right: 15px;

      font-size: 18px;
      line-height: 26px;
      color: #575757;
    }
  }
}
.footer {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  margin-right: 30px;
  margin-left: 30px;
  margin-bottom: 30px;
}
</style>
