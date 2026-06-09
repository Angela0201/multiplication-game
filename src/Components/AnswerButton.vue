<script setup>
defineProps(['answer', 'buttonClass'])
defineEmits(['choose'])
</script>

<template>
  <button :class="buttonClass" @click="$emit('choose', answer)">
    {{ answer }}
  </button>
</template>