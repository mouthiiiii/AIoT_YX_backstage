<script setup>
import { ref } from 'vue';
const props = defineProps({
    title: String,
    justify: String,
})

const emit = defineEmits(["StatusChange"])

const toggleStatus = ref(true)

function changeToggle () {
    toggleStatus.value = !toggleStatus.value
    emit("StatusChange", toggleStatus.value)
}

</script>
<template>
    <div>
        <button class="" type="button" @click="changeToggle">
            <div class="title">{{ title }}</div>
            <div class="w-[100%] flex" :style="{ justifyContent: justify }">
                <div class="toggle" :class="{ active: !toggleStatus }">
                    <div class="switch" :class="{ active_switch: !toggleStatus}"></div>
                </div>
            </div>
        </button>
    </div>
</template>
<style lang="scss" scoped>
.title {
    height: 20px;
    font-size: 14px;
    line-height: 20px;
    color: #575757;
}
.toggle {
    width: 52px;
    height: 24px;
    display: flex;
    align-items: center;
    border-radius: 42px;
    background-color: #76B2B9;
    padding: 2px;
    margin-top: 2px;
    transition: background-color 0.3s;
    .switch {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background-color: #FFFFFF;
        transition: transform 0.3s, background-color 0.3s;
    }
}
.active {
    background-color: #D2E8EB;
}
.active_switch {
    transform: translate(28px);
    background-color: #A7D2D7 !important;
}
</style>