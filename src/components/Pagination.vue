<script setup>
import { ref, watch } from "vue";

import arrowLeft from "../assets/arrowLeft.svg";
import arrowRight from "../assets/arrowRight.svg";

const props = defineProps({
  total: Number,
  initParams: String,
})

const emit = defineEmits(["emitActivePage"])

const activePage = ref(1);
const showPage = ref(2);

function bookmarkGo(action) {
  switch (action) {
    case "back":
      if (activePage.value > 1) {
        if (activePage.value !== props.total && activePage.value !== 2) {
          showPage.value--;
        }
        activePage.value--;
      }
      break;
    case "forward":
      if (activePage.value < props.total) {
        activePage.value++;
        if (activePage.value !== props.total && activePage.value !== 2) {
          showPage.value++;
        }
      }
      break;
  }
}

function bookmarkChange(page) {
  activePage.value = page;
  if(page !== 1 && page !== props.total) {
    showPage.value = page;
  }
}

watch(activePage, (newValue) => {
    emit("emitActivePage", newValue)
})
watch(props, (newValue) => {
  activePage.value = 1
  showPage.value = 2
})

</script>
<template>
  <div class="pagination">
    <div class="bookmark">
      <ul>
        <li>
          <button type="button" @click="bookmarkGo('back')">
            <img :src="arrowLeft" alt="" />
          </button>
        </li>

        <li :class="{ active_page: activePage === 1 }">
          <button type="button" @click="bookmarkChange(showPage - 1)">
            {{ showPage - 1 }}
          </button>
        </li>
        <li :class="{ active_page: activePage !== 1 && (activePage !== total || activePage === 2 && total === 2)
         }" v-if="total >= 2">
          <button type="button" @click="bookmarkChange(showPage)">
            {{ showPage }}
          </button>
        </li>
        <li :class="{ active_page: activePage === total }" v-if="total >= 3">
          <button type="button" @click="bookmarkChange(showPage + 1)">
            {{ showPage + 1 }}
          </button>
        </li>

        <li>
          <button type="button" @click="bookmarkGo('forward')">
            <img :src="arrowRight" alt="" />
          </button>
        </li>
      </ul>
    </div>
    <div class="status">目前{{ activePage }}，共{{ total }}頁</div>
  </div>
</template>
<style lang="scss" scoped>
.pagination {
  height: 60px;
  text-align: end;
  .bookmark {
    width: 100%;
    height: 40px;
    border-radius: 10px;
    overflow: hidden;
    ul {
      display: flex;
      li {
        width: 40px;
        height: 39px;
        box-sizing: border-box;
        border-right: 1px solid #c4c4c4;
        background-color: #eaf3f4;

        &:last-of-type {
          border: none;
        }
        button {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 40px;
          height: 100%;
        }
      }
      .active_page {
        background-color: #71afb6;
        color: #ffffff;
      }
    }
  }
  .status {
    margin-top: 6px;
    font-size: 12px;
    color: #8a8a8a;
  }
}
</style>
