<script setup>
defineProps(['settings'])
</script>

<template>
  <div class="settings-page">
    <h2>{{ $t('settings') }}</h2>

    <div class="setting-block">
      <label>{{ $t('difficulty') }}</label>
      <select v-model="settings.difficulty">
        <option v-for="number in 19" :key="number + 1" :value="number + 1">
          {{ number + 1 }}
        </option>
      </select>
    </div>

    <div class="setting-block">
      <label>{{ $t('language') }}</label>
      <select v-model="settings.language">
        <option value="et">Eesti</option>
        <option value="en">English</option>
        <option value="ru">Русский</option>
      </select>
    </div>

    <div class="setting-block">
      <label>{{ $t('theme') }}</label>
      <select v-model="settings.theme">
        <option value="Light">{{ $t('light') }}</option>
        <option value="Dark">{{ $t('dark') }}</option>
      </select>
    </div>

    <div class="bottom-nav">
      <button @click="$emit('back')">
        {{ $t('home') }}
      </button>

      <button @click="$emit('openGame')">
        {{ $t('game') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.settings-page {
  width: 360px;
  margin: 0 auto;
  min-height: calc(100vh - 140px);
  position: relative;
  text-align: center;
}

h2 {
  margin-top: 0;
  margin-bottom: 28px;
}

.setting-block {
  width: 180px;
  margin: 0 auto 22px;
  text-align: left;
}

.setting-block label {
  display: block;
  margin-left: 6px;
  margin-bottom: 8px;
  font-size: 16px;
}

.setting-block select {
  width: 160px;
  height: 46px;
  padding: 0 16px;
  border: 1px solid #dddddd;
  border-radius: 4px;
  background: white;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);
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