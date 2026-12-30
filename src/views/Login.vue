<template>
  <ul class="flex h-screen w-screen">
    <li class="w-[40%] flex flex-col">
      <div class="side-top"></div>
      <h2>登入</h2>
      <div class="side-bottom flex-1"></div>
    </li>
    <li class="wrapper-login">
      <div class="flex items-center">
        <h1>歡迎進入</h1>
        <img :src="logo" alt="商場管理後台" class="h-[38px] ml-[30px]" />
      </div>
      <h4 class="text-grayC4 text-left text-[18px] mb-[78px]">
        請登入您的帳號
      </h4>
      <h3>帳號</h3>
      <label for="account">
        <input
          type="text"
          name=""
          id="account"
          required
          v-model="account"
          class="mb-[50px]"
        />
      </label>

      <h3>密碼</h3>
      <label for="password">
        <input
          :type="showPassword ? 'text' : 'password'"
          name=""
          id="password"
          ref="inputPassword"
          required
          v-model="password"
          class="mb-[140px]"
          @keyup.enter="login()"
        />
        <img
          :src="eyeClose"
          alt="眼睛閉著"
          class="eye-close-icon"
          @click="showPassword = false"
          v-if="showPassword"
        />
        <img
          :src="eyeOpen"
          alt="眼睛張開"
          class="eye-open-icon"
          @click="showPassword = true"
          v-else
        />
      </label>

      <button class="btn-basic" type="submit " @click="login()">登入</button>
    </li>
  </ul>
</template>

<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useToast } from "primevue/usetoast";

//picture
import logo from "../assets/logo.svg";
import eyeClose from "../assets/eye-close.png";
import eyeOpen from "../assets/eye-open.png";

import { postLogin } from "../api/apiApp";

const route = useRoute();
const router = useRouter();
const toast = useToast()
// 展示模式先填好示範帳密，任何帳密都能登入
const account = ref(import.meta.env.VITE_DEMO === "true" ? "demo" : "");
const password = ref(import.meta.env.VITE_DEMO === "true" ? "demo" : "");
const inputPassword = ref(null);

const showPassword = ref(false);


async function apiPostLogin(username, password) {
  const key1 = "username";
  const key2 = "password"
  try {
    const response = await postLogin({
      [key1]: username,
      [key2]: password
    })
    localStorage.setItem("token", response.data.access_token)
    router.push("/News");
  } catch(error) {
    toast.add({
      severity: "error",
      summary: "錯誤的帳號密碼",
      life: 3000,
    });
    console.error(error)
  }
}

/**
 * 驗證帳號密碼
 */
async function login() {
  if (account.value.trim() === "" || password.value.trim() === "") {
    toast.add({
      severity: "warn",
      summary: "請填入完整的帳號密碼",
      life: 3000,
    });
    return;
  }
  
  apiPostLogin(account.value, password.value)
  
}

/**
 * 取得token
 */
async function checkVerify() {}
</script>

<style scoped lang="scss">
.side-top {
  background-color: #eaf3f4;
  border-radius: 0 0 50px 0;
  height: 300px;
}
.side-bottom {
  background-color: #eaf3f4;
  border-radius: 0 50px 0 0;
}
h1 {
  font-size: 36px;
  font-weight: 500;
  color: #575757;
}
h2 {
  font-size: 30px;
  font-weight: 500;
  line-height: 94px;
  color: #71afb6;
  text-align: right;
  padding-right: 70px;
}
h3 {
  text-align: left;
  color: #575757;
  font-family: Noto Sans TC;
  font-size: 22px;
  font-weight: 400;
  line-height: 31.86px;
  text-align: left;

  margin-bottom: 20px;
}
.wrapper-login {
  background-color: white;
  width: 60%;
  display: flex;
  flex-direction: column;
  padding: 93px 170px 0 120px;
}
label {
  position: relative;
}
input {
  width: 100%;
  border-radius: 10px;
  border: 1px solid #c4c4c4;
  height: 50px;
  padding: 0 12px;
}
.eye-open-icon {
  width: 26px;
  position: absolute;
  right: 20px;
  top: 16px;
  cursor: pointer;
}
.eye-close-icon {
  width: 27px;
  position: absolute;
  right: 20px;
  top: 11px;
  cursor: pointer;
}
</style>
