<script setup>
import { onMounted, ref, watch, toRef } from 'vue';
const props = defineProps({
  list: Array,
  borderRadius: String,
  defaultOption: String
});

const emit = defineEmits(["getRadioValue"])

const activeRadio = ref("")

function toggleRadioStatus(item) {
    if(activeRadio.value === item && !props.defaultOption) {
        activeRadio.value = ""
    } else {
      activeRadio.value = item
    }
    emit("getRadioValue", activeRadio.value)
}

onMounted(() => {
    activeRadio.value = props.defaultOption
})
watch(toRef(props, 'defaultOption'), (newValue) => {
  activeRadio.value = newValue
})
</script>
<template>
  <div class="flex">
    <button
      class="radio-wrapper flex items-center"
      
      v-for="item in list"
      @click="toggleRadioStatus(item)"
    >
      <div class="radio" :class="{ active: activeRadio === item }" :style="{
        borderRadius: borderRadius
      }"></div>
      <label>{{ item }}</label>
    </button>
  </div>
</template>
<style lang="scss" scoped>
.radio-wrapper {
  margin-right: 15px;
  font-size: 18px;
  line-height: 26px;
  color: #575757;
  .radio {
    width: 14px;
    height: 14px;
    border: 3px solid #FFFFFF;
    box-shadow: 0 0 0px 1px #C4C4C4;
    margin-right: 10px;
    padding: 3px;

    }
  .active {
    background-color: #71AFB6;
  }
  label {
    cursor: pointer;
    
  }
}
</style>
