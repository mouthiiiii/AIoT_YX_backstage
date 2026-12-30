<script setup>
import Select from "../components/Select.vue";
import Pagination from "../components/Pagination.vue";
import SlotList from "../components/SlotList.vue";

import magnifier from "../assets/magnifier.svg";
import camera from "../assets/camera.svg"
import SVGCross from "../assets/SVGCross.vue";

const filterList = ["全館活動", "品牌訊息", "特賣活動", "藝文展覽", "公告專區"];
const slotList = [{}, {}, {}, {}, {}, {}, {}];
function apiGetInfoList() {}
</script>
<template>
  <section class="home">
    <div class="subject">主頁</div>
    <div class="card">
      <div class="card-wrapper">
        <div class="title">消息名單</div>
        <div class="toolbar">
          <div>
            <Select
              class="w-[250px]"
              :list="filterList"
              :dropArrowColor="'#71AFB6'"
              :optionWidth="'250px'"
            />
          </div>
          <div class="flex">
            <div class="input">
              <img :src="magnifier" alt="" />
              <input type="text" placeholder="搜尋名單名稱" />
              <button type="button">
                <SVGCross :color="'#71AFB6'" />
              </button>
            </div>
            <Pagination :total="10" />
          </div>
        </div>
        <SlotList :slotList="slotList" />
      </div>
      <div class="card-wrapper">
        <div class="title">
          輪播名單
          <div class="remark">最多輪播8個消息</div>
        </div>
        <div class="content-carousel"></div>
      </div>
    </div>
    <div class="footer">
        <button class="btn-mix w-[124px]" type="button">
            <img :src="camera" alt="">
            <div>儲存</div>
        </button>
    </div>
  </section>
</template>
<style lang="scss" scoped>
.home {

  .card {


    .card-wrapper {
      
      .title {
        font-size: 18px;
        color: #71afb6;
        margin-bottom: 15px;
        display: flex;
        .remark {
          color: #c4c4c4;
          margin-left: 24px;
        }
      }
      .toolbar {
        display: flex;
        justify-content: space-between;
      
        .input {
          width: 250px;
          height: 40px;
          border: 1px solid #c4c4c4;
          border-radius: 10px;
          display: flex;
          align-items: center;
          margin-right: 25px;
          img {
            margin-right: 20px;
            margin-left: 20px;
          }
          input {
            width: 140px;
            &::placeholder {
              font-size: 18px;
              color: #c4c4c4;
            }
          }
          button {
            height: 100%;
            background-color: transparent;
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
      .content-carousel {
        width: 100%;
        height: 108px;
        border: 1px solid #c4c4c4;
        border-radius: 10px;
      }
    }
    }
    .footer {
        display: flex;
        justify-content: end;
        margin-top: 20px;
        margin-right: 30px;
        margin-left: 30px;
    }
}
</style>
