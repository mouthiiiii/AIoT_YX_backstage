import { defineStore } from "pinia";
import {
  postUploadInformat,
  postInformationPage,
  postListBrands,
} from "../../api/apiNews";

const today = new Date();
const start = formatDateToISO(today);
const oneWeekLater = new Date(today);
oneWeekLater.setDate(today.getDate() + 7);
const end = formatDateToISO(oneWeekLater);

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // 月份從0開始，所以+1
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

function formatDateToISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // 月份從0開始，所以加1
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}T00:00:00`;
}

function validateFields(fields) {
  const errors = []

  for (const key in fields) {
    const { value, required } = fields[key]

    if (required) {
      const isEmpty = (val) => {
        if (val === null || val === undefined) return true
        if (typeof val === 'string') return val.trim() === ''
        if (typeof val === 'object') {
          return Object.values(val).every(isEmpty)
        }
        return false
      }

      if (isEmpty(value)) {
        errors.push(key)
      }
    }
  }

  return errors
}

export const useNewsStore = defineStore("user", {
  state: () => ({
    data: {
      info_name: {
        value: "",
        required: true,
      },
      tab_type: {
        value: "",
        required: true,
      },
      info_start: {
        value: start,
        required: false,
      },
      info_end: {
        value: end,
        required: false,
      },
      campaign_start: {
        value: start,
        required: false,
      },
      campaign_end: {
        value: end,
        required: false,
      },
      detail: {
        value: "",
        required: false,
      },
      category: {
        value: "",
        required: false,
      },
      brand_name: {
        value: "",
        required: false,
      },
      small_image: {
        value: {
          name: "",
          url: "",
        },
        required: true,
      },
      large_image: {
        value: {
          name: "",
          url: "",
        },
        required: false,
      },
      note: {
        value: "",
        required: false,
      },
      play: {
        value: false,
        required: false,
      },
    },
    loading: false,
    brandList: [], // 品牌清單
    scheduleInfinite: false,
    task_type: 0, // 0: 新增, 1: 修改
  }),

  actions: {
    async fetchBrandList(category) {
      try {
        const response = await postListBrands({
          floor: null,
          category: category || "所有品牌",
        });
        this.brandList = [];
        response.data.forEach((e) => {
          this.brandList.push(e.brand_name);
        });
      } catch (error) {
        console.error(error);
      }
    },
    async setData(info_name) {
      try {
        const response = await postInformationPage({
          info_name: info_name,
        });
        // console.log(response.data)
        Object.keys(response.data).forEach((e) => {
          if (!this.data[e]) return;
          this.data[e].value = response.data[e];
        });
        if (response.data.info_end === "2099-12-31T23:59:59") {
          const date = new Date(response.data.info_start);
          date.setDate(date.getDate() + 6);
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, "0");
          const day = String(date.getDate()).padStart(2, "0");
          this.data.info_end.value = `${year}-${month}-${day}T23:59:59`;
          this.data.campaign_end.value = `${year}-${month}-${day}T23:59:59`;
          this.scheduleInfinite = true;
        } else {
          this.scheduleInfinite = false;
        }
        console.log(this.data);
      } catch (error) {
        console.error(error);
      }
    },
    async uploadData(success, error) {
      let body = {};
      Object.keys(this.data).forEach((e) => {
        // console.log(this.data[e])
        switch (e) {
          case "info_start":
          case "campaign_start":
            body[e] = this.scheduleInfinite
              ? formatDate(new Date())
              : this.data[e].value;
            break;
          case "info_end":
          case "campaign_end":
            body[e] = this.scheduleInfinite
              ? "2099-12-31 23:59:59"
              : this.data[e].value;
            break;
          default:
            body[e] = this.data[e].value;
            break;
        }
      });

      const errors = validateFields(this.data)
      if(errors.length > 0) {
        error(errors);
      } else {
        console.log(body)
        await postUploadInformat(body, { task_type: 0 });
        success()
      }
    },

    setTaskType(type) {
      this.task_type = type;
    },
    changeData(target, value) {
      this.data[target].value = value;
    },
    toggleScheduleInfinite() {
      this.scheduleInfinite = !this.scheduleInfinite;
    },
    resetData() {
      this.data = {
        info_name: {
          value: "",
          required: true,
        },
        tab_type: {
          value: "",
          required: true,
        },
        info_start: {
          value: start,
          required: false,
        },
        info_end: {
          value: end,
          required: false,
        },
        campaign_start: {
          value: start,
          required: false,
        },
        campaign_end: {
          value: end,
          required: false,
        },
        detail: {
          value: "",
          required: false,
        },
        category: {
          value: "",
          required: false,
        },
        brand_name: {
          value: "",
          required: false,
        },
        small_image: {
          value: {
            name: "",
            url: "",
          },
          required: true,
        },
        large_image: {
          value: {
            name: "",
            url: "",
          },
          required: false,
        },
        note: {
          value: "",
          required: false,
        },
        play: {
          value: false,
          required: false,
        },
      };
      this.scheduleInfinite = false
    },
  },
});
