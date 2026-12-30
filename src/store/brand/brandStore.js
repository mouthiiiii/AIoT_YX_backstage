import { defineStore } from "pinia";
import {
    postUploadBrand,
    postBrandInformation
} from "../../api/apiBrandInfo"

function validateFields(fields) {
  const errors = [];

  for (const key in fields) {
    const { value, required } = fields[key];

    if (required) {
      const isEmpty = (val) => {
        if (val === null || val === undefined) return true;
        if (typeof val === "string") return val.trim() === "";
        if (typeof val === "object") {
          return Object.values(val).every(isEmpty);
        }
        return false;
      };

      if (isEmpty(value)) {
        errors.push(key);
      }
    }
  }

  return errors;
}

export const useBrandStore = defineStore("brand", {
  state: () => ({
    data: {
      brand_name: {
        value: "",
        required: true,
      },
      floor: {
        value: "",
        required: true,
      },
      building: {
        value: "",
        required: false,
      },
      category: {
        value: "",
        required: true,
      },
      sub_category: {
        value: "",
        required: false,
      },
      logo: {
        value: {
          name: "",
          url: "",
        },
        required: true,
      },
      photos: {
        value: {
          name: [],
          url: [],
        },
        required: false,
      },
      web: {
        value: "",
        required: false,
      },
      book: {
        value: "",
        required: false,
      },
      tel: {
        value: "",
        required: false,
      },
      detail: {
        value: "",
        required: false,
      },
    },
    loading: false,
    brandList: [], // 品牌清單
    task_type: 0, // 0: 新增, 1: 修改
  }),

  actions: {
    async setData(brand_name) {
      try {
        const response = await postBrandInformation({
          brand_name: brand_name,
        });
        Object.keys(response.data).forEach((e) => {
          if (!this.data[e]) return;
          this.data[e].value = response.data[e];
        });
        console.log(this.data);
      } catch (error) {
        console.error(error);
      }
    },
    async uploadData(tag, success, error) {
      let body = {};
      Object.keys(this.data).forEach((e) => {
        body[e] = this.data[e].value;
      });
      body['tag'] = tag

      const errors = validateFields(this.data);
      if (errors.length > 0) {
        error(errors);
      } else {
        console.log(body);
        await postUploadBrand(body, { task_type: 0 }).then(() => {
          success();
          this.task_type = 0
        });
      }
    },

    setTaskType(type) {
      this.task_type = type;
    },
    changeData(target, value) {
      this.data[target].value = value;
    },
    resetData() {
      this.data = {
        brand_name: {
          value: "",
          required: true,
        },
        floor: {
          value: "",
          required: true,
        },
        building: {
          value: "",
          required: false,
        },
        category: {
          value: "",
          required: true,
        },
        sub_category: {
          value: "",
          required: false,
        },
        logo: {
          value: {
            name: "",
            url: "",
          },
          required: true,
        },
        photos: {
          value: {
            name: [],
            url: [],
          },
          required: false,
        },
        web: {
          value: "",
          required: false,
        },
        book: {
          value: "",
          required: false,
        },
        tel: {
          value: "",
          required: false,
        },
        detail: {
          value: "",
          required: false,
        },
      };
    },
  },
});
