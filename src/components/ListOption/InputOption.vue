<script setup>
import { ref, watch, toRef } from 'vue';

const props = defineProps({
    defaultInput: String,
    limit: Number,
    remark: Boolean,
    required: {
        type: Object,
        default: {
            enable: false,
            remind: ''
        }
    },
})
const emit = defineEmits(["getInputValue"])

const inputValue = ref("")

watch(inputValue, (newValue) => {
    emit("getInputValue", newValue)
})
watch(toRef(props, 'defaultInput'), (newValue) => {
    inputValue.value = newValue
})
</script>
<template>
    <div class="input-option">
        <input :class="{ required: required.enable }" v-model="inputValue" type="text">
        <div class="limit" v-if="remark">(英文、數字、空格以及半形符號為1個字符，中文和全形符號為2個字符，共可輸入<span style="color: #71AFB6">{{ limit }}</span>個字符，字符過多將由系統自動縮減。)<span style="color: #FF0000" v-if="required.enable">{{ required.remind }}</span></div>
        <div class="required-info" style="color: #FF0000" v-if="!remark && required.enable">{{ required.remind }}</div>
    </div>
</template>
<style lang="scss" scoped>
.input-option {
    input {
        width: 100%;
        height: 40px;
        border-radius: 10px;
        background-color: #EAF3F4;
        padding-left: 20px;
        &:focus {
            outline: 2px solid #71AFB6;
        }
    }
    .required {
        border: 1px solid #FF0000;
    }
    .limit {
        font-size: 14px;
        margin-top: 10px;
    }
    .required-info {
        font-size: 14px;
        height: 0;
    }
}
</style>