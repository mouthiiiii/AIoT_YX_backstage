import "./demo/mockApi"; // 展示模式才會生效，必須是第一個 import
import { createApp } from "vue";
import "./style.css";

import App from "./App.vue";
import router from "./router";

//pinia
import { createPinia, storeToRefs } from "pinia";
const pinia = createPinia();
pinia.use(
  createPersistedState({
    storage: sessionStorage, //設定Pinia檔persist為true時，默認資料儲存的位置
  })
);
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import { createPersistedState } from "pinia-plugin-persistedstate";

//PrimeVue DataTable start
import PrimeVue from "primevue/config";
import "primeicons/primeicons.css";
import "primevue/resources/primevue.min.css";
import 'primevue/resources/themes/saga-blue/theme.css';
import ToastService from 'primevue/toastservice'
import ConfirmDialog from 'primevue/confirmdialog'
import ConfirmationService from 'primevue/confirmationservice'
import Tooltip from "primevue/tooltip";

//ApexChart.js
import VueApexCharts from "vue3-apexcharts";

import { VueDraggableNext } from 'vuedraggable'
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css'

//css
import "./css/basic.css";
import "./scss/main.scss";

//行事曆套件
import VCalendar from "v-calendar";
import "v-calendar/style.css";

const app = createApp(App);
app.config.errorHandler = (err) => {
  console.error("捕抓到錯誤訊息", err);
};

app.component('VueDatePicker', VueDatePicker);
app.component('draggable', VueDraggableNext)

app
  .use(router)
  .use(pinia)
  .use(PrimeVue, { zIndex: { tooltip: 200 } })
  .use(ToastService)
  .use(ConfirmationService)
  .component('ConfirmDialog', ConfirmDialog)
  .use(VueApexCharts)
  .use(VCalendar, {})
  .directive("tooltip", Tooltip)
  .mount("#app");
