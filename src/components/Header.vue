<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router"
import { onClickOutside } from "@vueuse/core";

//picture
import HeaderLogo from "../assets/logo.svg";
import AccountIcon from "../assets/account.svg";
import signOut from "../assets/signOut.svg"

const router = useRouter()

const showSetting = ref(false)

const settingAction = ref(null)

function clickAccount () {
  showSetting.value = !showSetting.value
}

function clickSignOut () {
  localStorage.removeItem("token")
  router.push('/Login')
}

function closeAction() {
  showSetting.value = false
}

onClickOutside(settingAction, () => closeAction())

</script>
<template>
  <header>
    <div>
      <img
        :src="HeaderLogo"
        alt="商場管理後台"
        class="h-[36px] cursor-pointer"
      />
    </div>
    <div ref="settingAction">
      <button type="button" @click="clickAccount">
        <img
          :src="AccountIcon"
          alt="帳戶"
          class="h-[42px] aspect-square cursor-pointer"
        />
      </button>
      <div class="setting-modal" :style="{ maxHeight: showSetting ? '300px' : '0'}">
        <div class="modal_header">
          <div class="title">展示帳號</div>
          <div class="user">Admin</div>
        </div>
        <ul class="action">
          <li>
            <button type="button" @click="clickSignOut">
              <img :src="signOut" alt="">
              登出
            </button>
          </li>
        </ul>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
header {
  width: 100%;
  height: 100px;
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0px 5px 5px 0px #0000000d;

  padding-left: 53px;
  padding-right: 65px;

  .setting-modal {
    position: absolute;
    z-index: 999;
    margin-left: -120px;
    width: 180px;
    overflow: hidden;
    border-radius: 15px;
    background-color: #FFFFFF;
    // border: 0.5px solid #C4C4C4;
    box-shadow: 0px 0px 5px 0px #0000000D;
    transition: max-height 0.3s linear;

    .modal_header {
      padding-top: 10px;
      padding-bottom: 10px;
      padding-left: 20px;
      box-shadow: 0px 3px 5px 0px #0000000D;
      .title {
        font-size: 18px;
        color: #575757;
        text-align: start;
      }
      .user {
        font-size: 12px;
        color: #C4C4C4;
        text-align: start;
      }
    }
    .action {
      li {
        border-bottom: 0.5px solid #C4C4C4;
        padding-left: 20px;
        padding-top: 6px;
        padding-bottom: 6px;
        color: #C4C4C4;
        a {
          display: flex;
          color: #C4C4C4;
          img {
            margin-right: 20px;
          }
        }
        button {
          display: flex;
          align-items: center;
          img {
            margin-right: 20px;
          }
        }
        &:last-of-type {
          border-bottom: none;
        }
      }
    }
  }
}
</style>
