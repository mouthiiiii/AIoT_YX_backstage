<script setup>
const props = defineProps({
  color: String,
});
</script>
<template>
  <svg
    width="15"
    height="16"
    viewBox="0 0 15 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8.25 4.25H6.75V7.25H3.75V8.75H6.75V11.75H8.25V8.75H11.25V7.25H8.25V4.25ZM7.5 0.5C3.36 0.5 0 3.86 0 8C0 12.14 3.36 15.5 7.5 15.5C11.64 15.5 15 12.14 15 8C15 3.86 11.64 0.5 7.5 0.5ZM7.5 14C4.1925 14 1.5 11.3075 1.5 8C1.5 4.6925 4.1925 2 7.5 2C10.8075 2 13.5 4.6925 13.5 8C13.5 11.3075 10.8075 14 7.5 14Z"
      :fill="color"
    />
  </svg>
</template>
