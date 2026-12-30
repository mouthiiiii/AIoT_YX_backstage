<script setup>
const props = defineProps({
    color: String
})
</script>
<template>
  <svg
    width="25"
    height="24"
    viewBox="0 0 25 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="13"
      cy="11.9473"
      r="2.5"
      transform="rotate(90 13 11.9473)"
      :fill="color"
    />
    <circle
      cx="3.05469"
      cy="11.9473"
      r="2.5"
      transform="rotate(90 3.05469 11.9473)"
      :fill="color"
    />
    <circle
      cx="21.9453"
      cy="11.9473"
      r="2.5"
      transform="rotate(90 21.9453 11.9473)"
      :fill="color"
    />
  </svg>
</template>
