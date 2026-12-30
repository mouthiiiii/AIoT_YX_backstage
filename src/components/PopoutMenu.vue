<template>
    <ul
    ref="popoutMenu"
      class="wrapper-popout-menu"
    >
      <li
        v-for="item in menuList"
        :key="item.label"
        class="option whitespace-nowrap"
        :class="props?.menuList.length === 1 ? 'rounded-[10px]' : ''"
        data-gtm="popout-option"
        @click="item.command(todo),closeMenu()"
      >
      <img
            class="option-img"
            :src="item?.img"
            alt="Image"
            v-if="item?.img"
          />
          <div class="option-text">{{ item?.label }}</div>
      </li>
    </ul>
  </template>
  
  <script setup>
  import { ref, Teleport } from "vue";
  import { onClickOutside } from "@vueuse/core";
  
  const emits = defineEmits(["close", 'toggle'])
  const props = defineProps({
    //選單的選項
    menuList: {
      type: Array,
      default: () => [],
    },
    //點擊後要執行的function
    todo: {
      type: Object,
      default: () => {},
    },
  });
const popoutMenu = ref(null);
onClickOutside(popoutMenu, () => {
    closeMenu()
});

function closeMenu() {
    emits("close");
}

  </script>
  
  <style scoped lang="scss">
  /* menu for dropdown in LabelManage  預期的新popout樣式*/
  .wrapper-popout-menu {
    background-color: white;
    box-shadow: 0px 0px 5px 3px rgba(0, 0, 0, 0.05);
    border-radius: 10px;
    color: #575757;
    font-size: 18px;
    cursor: default;
    padding: 0;
    position: absolute;
    z-index: 50;
    .option {
      padding: 7px 15px;
      display: flex;
      align-items: center;
      cursor: pointer;
      img{
        top: 1px;
        width: 18px;
        height: 18px;
      }
      .option-text {
            margin-left: 14px;
            // white-space: nowrap;
        }
    }
    .option:hover {
      background-color: #eaf3f4;
      color: #575757;
    }
    .option:first-child:hover {
      border-radius: 10px 10px 0 0;
    }
    .option:last-child:hover {
      border-radius: 0 0 10px 10px;
    }
  }
  
  </style>
  