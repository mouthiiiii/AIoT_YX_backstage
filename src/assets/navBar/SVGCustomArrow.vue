<script setup>
const props = defineProps({
    color: String
})
</script>
<template>
  <svg
    width="12"
    height="8"
    viewBox="0 0 12 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.3485 0.818919C10.9392 0.376988 10.2404 0.376608 9.83059 0.818093L6 4.94467L2.16941 0.818093C1.75959 0.376608 1.06081 0.376988 0.651477 0.818918C0.283888 1.21578 0.283888 1.82876 0.651476 2.22562L6 8L11.3485 2.22562C11.7161 1.82876 11.7161 1.21578 11.3485 0.818919Z"
      :fill="color"
    />
  </svg>
</template>
