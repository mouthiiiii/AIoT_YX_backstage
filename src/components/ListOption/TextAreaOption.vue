<script setup>
import { ref, watch, toRef } from "vue";

const props = defineProps({
  defaultTextarea: String,
});

const emit = defineEmits(["getTextareaValue"]);

const textareaValue = ref("");

watch(textareaValue, (newValue) => {
  emit("getTextareaValue", newValue);
});
watch(toRef(props, 'defaultTextarea'), (newValue) => {
  textareaValue.value = newValue;
});
</script>
<template>
  <div>
    <textarea class="textarea" v-model="textareaValue"></textarea>
  </div>
</template>
<style lang="scss" scoped>
.textarea {
  width: 100%;
  height: 108px;
  border-radius: 10px;
  padding: 15px;
  background-color: #eaf3f4;
  font-size: 18px;
  line-height: 26px;
  color: #575757;
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    margin-top: 8px;
    margin-bottom: 8px;
  }
  &:focus {
    outline: 2px solid #71afb6;
  }
}
</style>
