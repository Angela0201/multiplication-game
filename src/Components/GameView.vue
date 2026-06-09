<script setup>
defineProps(['settings'])
</script>

<template>
  <div class="game-page">
    <button class="main-button" @click="$emit('startGame')">
      {{ $t('startGame') }}
    </button>

    <div class="bottom-nav">
      <button @click="$emit('back')">
        {{ $t('home') }}
      </button>

      <button @click="$emit('openSettings')">
        {{ $t('settings') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.game-page {
  width: 360px;
  margin: 0 auto;
  min-height: calc(100vh - 140px);
  position: relative;
  text-align: center;
}

.main-button {
  width: 230px;
  height: 45px;
  border: 1px solid #dddddd;
  border-radius: 5px;
  background: white;
  font-size: 16px;
  font-weight: bold;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.16);
}

.bottom-nav {
  position: absolute;
  bottom: 20px;
  left: 0;
  right: 0;
}

.bottom-nav button {
  margin: 4px;
}
</style>