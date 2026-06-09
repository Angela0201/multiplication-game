<template>
  <div class="home-page">
    <button class="menu-button" @click="$emit('openGame')">
      {{ $t('game') }}
    </button>

    <button class="menu-button" @click="$emit('openResults')">
      {{ $t('results') }}
    </button>

    <button class="menu-button" @click="$emit('openSettings')">
      {{ $t('settings') }}
    </button>
  </div>
</template>

<style scoped>
.home-page {
  width: 360px;
  margin: 0 auto;
  padding-top: 10px;
  text-align: center;
}

.menu-button {
  display: block;
  width: 230px;
  height: 45px;
  margin: 0 auto 16px;
  border: 1px solid #dddddd;
  border-radius: 5px;
  background: white;
  font-size: 16px;
  font-weight: bold;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.16);
}
</style>