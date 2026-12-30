<script setup>
import { ref, reactive, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useToast } from "primevue/usetoast";
import { useUnsavedChangesWarning } from "../../router/useUnsavedChangesWarning";

import Select from "../../components/Select.vue";
import ToggleBasic from "../../components/ToggleBasic.vue";
import draggable from "vuedraggable";
import CheckAlert from "../../components/Dialog/CheckAlert.vue";
import Dialog from "../../components/Dialog/Dialog.vue";

import sortPreviewDecorate from "../../assets/sortPreviewDecorate.png";
import eye from "../../assets/eye.svg";
import camera from "../../assets/camera.svg";
import SVGDrag from "../../assets/SVGDrag.vue";
import fontHeader from "../../assets/previewHeader.svg";
import fontTheme1 from "../../assets/fontTheme1.png";
import sortNavigationBar from "../../assets/sortNavigationBar.png"

import { postListInfo, postChangeOriginalRank } from "../../api/apiNews";

const toast = useToast();

const { isDataModified, registerRouteGuard } = useUnsavedChangesWarning();

const filterList = ["全館活動", "品牌訊息", "特賣活動", "會員好康", "公告專區"];

const isPreviewing = ref(false);

const expiredList = ref([]); // 已過期的消息

const activeTab = ref(filterList[0]);

const previewTab = ref(filterList[0]);

const isImageShowing = ref(true);

const isListChange = ref(false); // 列表被改變

const GhostingItem = ref("");

const oldIndex = ref();
const newIndex = ref();

const isModalOpen = ref(false);

const state = reactive({
  //需要拖拽的数据，拖拽后数据的顺序也会变化
  list: [],
});

const previewList = ref([])

async function apiPostListInfo(tab_type, preview) {
  try {
    const response = await postListInfo({
      tab_type: tab_type,
    });
    const arr = response.data.filter(item => item.info_mark !== '已過期')
    expiredList.value = response.data.filter(item => item.info_mark === '已過期')
    if(preview) {
      previewList.value = arr.sort(
        (a, b) => a.original_rank - b.original_rank
      );
    } else {
      state.list = arr.sort(
        (a, b) => a.original_rank - b.original_rank
      );
      previewList.value = state.list
    }
    console.log(state.list);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostChangeOriginalRank(body) {
  try {
    const response = await postChangeOriginalRank(body);
    toast.add({
      severity: "success",
      summary: "儲存成功!",
      life: 10000,
    });
  } catch (error) {
    console.error(error);
    toast.add({
      severity: "error",
      summary: "儲存失敗!",
      life: 10000,
    });
  }
}

function emitTabType(e) {
  activeTab.value = e;
  apiPostListInfo(e);
}

function emitPreviewTab(e) {
  previewTab.value = e
  console.log(e)
  apiPostListInfo(e, true);
}

function StatusChange(e) {
  isImageShowing.value = e;
  console.log(isImageShowing.value);
}

//拖拽开始的事件
const onStart = (e) => {
  console.log("开始拖拽", e.oldIndex);
  oldIndex.value = e.oldIndex;
  GhostingItem.value = state.list[e.oldIndex].name;
};

//拖拽结束的事件
const onEnd = (e) => {
  console.log("结束拖拽", e.newIndex, state.list);
  newIndex.value = e.newIndex;
  GhostingItem.value = "";
  if (newIndex.value !== oldIndex.value) {
    isListChange.value = true;
  }
};

function clickPreview() {
  isPreviewing.value = true;
}

function save() {
  const arr = [...state.list, ...expiredList.value]
  arr.forEach((e, index) => {
    e.original_rank = index;
  });
  apiPostChangeOriginalRank(arr);
  isListChange.value = false;
}

function closeModal() {
  isModalOpen.value = false;
}

function closePreview() {
  isPreviewing.value = false;
  previewList.value = state.list
}

onMounted(() => {
  apiPostListInfo("全館活動");
});
watch(isListChange, () => {
  isDataModified.value = isListChange.value;
});
registerRouteGuard();
</script>
<template>
  <CheckAlert @closeModal="closeModal" v-if="isModalOpen">
    <template v-slot:content>
      <div>排序尚未儲存，確定要離開嗎?</div>
    </template>

    <template v-slot:footer>
      <button
        class="btn-light w-[96px] mr-[10px]"
        type="button"
        @click="noSaveStay"
      >
        取消
      </button>
      <button class="btn-mix w-[96px]" type="button" @click="noSaveLeave">
        離開
      </button>
    </template>
  </CheckAlert>
  <Dialog
    :contentStyle="{
      top: '200px',
    }"
    :infoHeight="'570px'"
    @closeModal="closePreview"
    v-if="isPreviewing"
  >
    <div class="dialog">
      <div class="dialog-header">
        <div class="dialog-title">預覽排序</div>
        <Select
          class="w-[250px]"
          :list="filterList"
          :dropArrowColor="'#71AFB6'"
          :optionWidth="'250px'"
          :defaultItem="activeTab"
          @getSelectValue="emitPreviewTab"
        />
      </div>
      <div class="dialog-content">
        <div class="content-header">
          <div class="category">{{ previewTab }}</div>
          <div>
            <img :src="sortPreviewDecorate" alt="" />
          </div>
        </div>
        <ul class="content-portal">
          <li class="portal-item" v-for="list in previewList" :style="{ display: list.info_mark === '上架中'?'block':'none'}">
            <div class="img-wrapper">
              <img :src="list.small_image.url" alt="" />
            </div>
            <div class="detail">
              <div class="date">{{ list.info_time}}</div>
              <div class="name">{{ list.info_name }}</div>
              <div class="note">{{ list.note }}</div>
            </div>
          </li>
        </ul>
        <img class="navigation-bar" :src="sortNavigationBar" alt="">
      </div>
      <div class="dialog-footer">
        <div>僅顯示上架中消息</div>
      </div>
    </div>
  </Dialog>
  <div class="sort">
    <div class="card">
      <div class="card-wrapper">
        <div class="header">
          <div class="flex">
            <div class="title">消息排序</div>
            <Select
              class="w-[250px]"
              :list="filterList"
              :dropArrowColor="'#71AFB6'"
              :optionWidth="'250px'"
              @getSelectValue="emitTabType"
            />
          </div>
          <ToggleBasic
            :justify="'end'"
            :title="'圖片顯示'"
            @StatusChange="StatusChange"
          />
        </div>
        <div class="drag">
          <draggable
            :list="state.list"
            ghost-class="ghost"
            chosen-class="chosen-class"
            animation="100"
            @start="onStart"
            @end="onEnd"
            itemKey="ide"
          >
            <template #item="{ element }">
              <div class="drag-wrapper">
                <div class="drag-status" :style="{ backgroundColor: element.info_mark === '上架中'?'#FF8B8B':'#F9C357'}" v-if="element.info_mark === '上架中' ||element.info_mark === '待上架'">{{ element.info_mark }}</div>
                <div class="drag-header">
                  <div class="title">
                    {{ element.info_name }}
                  </div>
                  <div class="drag-icon">
                    <SVGDrag
                      :color="
                        GhostingItem === element.info_name
                          ? '#FFFFFF'
                          : '#71AFB6'
                      "
                    />
                  </div>
                </div>
                <div
                  class="drag-content"
                  :class="{
                    img_show: isImageShowing,
                  }"
                >
                  <img :src="element.small_image.url" alt="" />
                </div>
              </div>
            </template>
          </draggable>
        </div>
      </div>
    </div>
    <div class="farbar">
      <div class="farbar-header">
        <div class="text-strong">預覽排序</div>
        <div>僅顯示上架中消息</div>
      </div>
      <div class="farbar-body">
        <img :src="fontHeader" alt="" />
        <img :src="fontTheme1" alt="" />
        <ul class="theme-inner">
          <li
            :class="{ active: activeTab === filter }"
            v-for="filter in filterList"
          >
            {{ filter }}
          </li>
        </ul>
        <div class="content">
          <div class="content-header">
            <div class="category">{{ activeTab }}</div>
            <div>
              <img :src="sortPreviewDecorate" alt="" />
            </div>
          </div>
          <ul class="content-portal">
            <li class="portal-item" v-for="list in state.list" :style="{ display: list.info_mark === '上架中'?'block':'none'}">
              <div class="img-wrapper">
                <img :src="list.small_image.url" alt="" />
              </div>
              <div class="detail">
                <div class="date">{{ list.info_time }}</div>
                <div class="name">{{ list.info_name }}</div>
                <div class="note">{{ list.note }}</div>
              </div>
            </li>
          </ul>
        </div>
        <img class="navigation-bar" :src="sortNavigationBar" alt="">
      </div>
    </div>
  </div>
  <div class="footer">
    <button
      class="preview btn-light w-[160px]"
      type="button"
      @click="clickPreview"
    >
      <img :src="eye" alt="" />
      <div>預覽排序</div>
    </button>
    <button class="btn-mix w-[124px]" type="button" @click="save">
      <img :src="camera" alt="" />
      <div>儲存</div>
    </button>
  </div>
</template>
<style lang="scss" scoped>
.dialog {
  height: 100%;
  padding: 20px;
  .dialog-header {
    display: flex;
    justify-content: space-between;
    align-items: centeritle;
    font-family: GenSenRounded;
    .dialog-title {
      font-family: Noto Sans TC;
      font-weight: 400;
      font-size: 18px;
      color: #71afb6;
      display: flex;
      align-items: center;
    }
  }
  .dialog-content {
    margin-top: 10px;
    width: 100%;
    height: 458px;
    border: 1px solid #cccccc;
    background-color: #f2f2f2;
    .content-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 16px;
      margin-right: 13.2px;
      margin-left: 13.2px;
      .category {
        font-family: GenSenRounded;
        font-weight: 500;
        font-size: 22px;
        color: #393334;
      }
    }
    .content-portal {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      column-gap: 11.01px;
      row-gap: 7px;
      max-height: 380px;
      overflow-y: auto;
      margin-top: 13px;
      margin-left: 8.81px;
      padding-right: 2px;
      margin-right: 3.81px;
      padding-bottom: 26px;
      &::-webkit-scrollbar {
        width: 3px;
      }
      .portal-item {
        height: fit-content;
        box-shadow: -1.55px 1.55px 6.21px 0px #5757574d;
        background-color: #ffffff;
        border-radius: 2.11px;
        font-size: 7.71px;
        .img-wrapper {
          height: 70px;
          overflow: hidden;
        }
        .detail {
          padding: 6.21px;
          text-align: start;
          width: 127px;
          .date {
            color: #a17d3f;
          }
          .name {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .note {
            height: 11.55px;
          }
        }
      }
    }
    .navigation-bar {
      position: absolute;
      left: calc(50% - 74.5px);
      bottom: 42px;
      width: 149px;
    }
  }
  .dialog-footer {
    margin-top: 4px;
    font-family: Noto Sans TC;
    font-weight: 400;
    font-size: 18px;
    color: #575757;
  }
}
.sort {
  display: flex;
  .card {
    @media (min-width: 1919.98px) {
      max-width: calc(100% - 466px);
    }
    .header {
      display: flex;
      justify-content: space-between;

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
    }
  }
  .farbar {
    width: 406px;
    margin-top: 25px;
    display: none;
    height: 728px;
    box-shadow: 0px 0px 5px 5px #0000000d;
    border-radius: 15px;
    padding: 20px;
    @media (min-width: 1919.98px) {
      display: block;
    }
    .farbar-header {
      display: flex;
      justify-content: start;
      align-items: center;
    }
    .farbar-body {
      position: relative;
      width: 100%;
      height: 646px;
      border: 1px solid #cccccc;
      margin-top: 20px;
      .theme-inner {
        position: absolute;
        display: flex;
        justify-content: space-around;
        margin-top: -40px;
        margin-right: 23px;
        margin-left: 23px;
        width: calc(100% - 46px);
        font-size: 11px;
        font-family: GenSenRounded;
        font-weight: 700;
        li {
          border-radius: 3.68px;
          border: 0.68px solid #bbbbbb;
          width: 55px;
          height: 26.42px;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #393334;
          &.active {
            border: none;
            background-color: #f6ab00;
            color: #ffffff;
            box-shadow: 2.71px 2.71px 8.13px 0px #e5930466;
          }
        }
      }
      .content {
        height: 406px;
        padding-top: 16px;
        background-color: #f2f2f2;
        .content-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-right: 13.2px;
          margin-left: 13.2px;
          .category {
            font-family: GenSenRounded;
            font-weight: 500;
            font-size: 22px;
            color: #393334;
          }
        }
        .content-portal {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          column-gap: 11.01px;
          row-gap: 7px;
          max-height: 331px;
          overflow-y: auto;
          margin-top: 13px;
          margin-left: 8.81px;
          padding-right: 2px;
          margin-right: 6.81px;
          padding-bottom: 26px;
          &::-webkit-scrollbar {
            width: 3px;
          }
          .portal-item {
            height: fit-content;
            box-shadow: -1.55px 1.55px 6.21px 0px #5757574d;
            background-color: #ffffff;
            border-radius: 2.11px;
            font-size: 7.71px;
            .img-wrapper {
              height: 60px;
              overflow: hidden;
            }
            .detail {
              padding: 6.21px;
              text-align: start;
              width: 98.72px;
              .date {
                color: #a17d3f;
              }
              .name {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              }
              .note {
                height: 11.55px;
              }
            }
          }
        }
      }
      .navigation-bar {
        position: absolute;
        left: calc(50% - 74.5px);
        width: 149px;
        margin-top: -24px;
      }
    }
  }
}

.drag {
  width: calc(100% + 10px);
  height: calc(100vh - 400px);
  min-height: 630px;
  overflow: auto;

  .ghost {
    background: linear-gradient(to right, #b4dbdf 0%, #71aeb6 100%) !important;

    .title {
      color: #ffffff !important;
    }
  }

  .chosen-class {
    opacity: 0.7;
  }

  .drag-wrapper {
    position: relative;
    display: inline-block;
    width: calc(100% / 3 - 20px);
    margin-top: 22px;
    margin-right: 20px;
    background-color: #eaf3f4;
    border-radius: 0 10px 10px 10px;
    .drag-status {
      position: absolute;
      top: -22px;
      font-size: 12px;
      background-color: #000000;
      color: #ffffff;
      padding: 2px 8px 2px 8px;
      border-radius: 4px 4px 0 0;
      display: flex;
      align-items: center;
    }
    .drag-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 40px;
      padding-left: 20px;
      padding-right: 20px;

      .title {
        width: calc(100% - 20px);
        height: 40px;
        line-height: 20px;
        padding-top: 10px;
        padding-bottom: 10px;
        display: block;
        color: #71afb6;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .drag-icon {
        cursor: url("../../assets/cursor/move_black.png"), move;
        color: black;
      }
    }

    .drag-content {
      margin-right: 10px;
      margin-left: 10px;
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.5s;

      img {
        width: 100%;
      }
    }

    .img_show {
      max-height: 300px;
      margin-bottom: 10px;
    }
  }
}

.footer {
  display: flex;
  justify-content: end;
  margin-top: 20px;
  margin-right: 30px;
  margin-left: 30px;
  margin-bottom: 30px;
  .preview {
    display: none;
  }
  @media (max-width: 1919.98px) {
    justify-content: space-between;
    .preview {
      display: flex;
    }
  }
}
.text-strong {
  color: #71afb6;
  margin-right: 16px;
}
</style>
