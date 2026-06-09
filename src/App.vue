<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import HomeView from './Components/HomeView.vue'
import SettingsView from './Components/SettingsView.vue'
import GameView from './Components/GameView.vue'
import GameSessionView from './Components/GameSessionView.vue'
import SaveResultView from './Components/SaveResultView.vue'
import ResultsView from './Components/ResultsView.vue'

const { locale } = useI18n()

const currentView = ref('home')
const lastResult = ref(null)

const settings = ref({
  language: 'et',
  theme: 'Light',
  difficulty: 10
})

watch(
  () => settings.value.language,
  (newLanguage) => {
    locale.value = newLanguage
  },
  { immediate: true }
)

const appClass = computed(() => {
  if (settings.value.theme === 'Dark') {
    return 'app dark-theme'
  }

  return 'app light-theme'
})

function finishByTime(result) {
  lastResult.value = result
  currentView.value = 'save'
}
</script>

<template>
  <div :class="appClass">
    <div class="top-bar">
      MULTIPLAY
    </div>

    <main class="screen">
      <HomeView
        v-if="currentView === 'home'"
        @openGame="currentView = 'game'"
        @openResults="currentView = 'results'"
        @openSettings="currentView = 'settings'"
      />

      <SettingsView
        v-if="currentView === 'settings'"
        :settings="settings"
        @back="currentView = 'home'"
        @openGame="currentView = 'game'"
      />

      <GameView
        v-if="currentView === 'game'"
        :settings="settings"
        @back="currentView = 'home'"
        @openSettings="currentView = 'settings'"
        @startGame="currentView = 'session'"
      />

      <GameSessionView
        v-if="currentView === 'session'"
        :settings="settings"
        @finishByTime="finishByTime"
        @finishManual="currentView = 'game'"
        @back="currentView = 'home'"
        @openSettings="currentView = 'settings'"
      />

      <SaveResultView
        v-if="currentView === 'save'"
        :result="lastResult"
        @startGame="currentView = 'session'"
        @openResults="currentView = 'results'"
        @back="currentView = 'home'"
        @openSettings="currentView = 'settings'"
      />

      <ResultsView
        v-if="currentView === 'results'"
        @back="currentView = 'home'"
        @openGame="currentView = 'game'"
      />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.app {
  min-height: 100vh;
}

.light-theme {
  background: #eeeeee;
  color: #222222;
}

.dark-theme {
  background: #1f1f1f;
  color: white;
}

.top-bar {
  background: #666666;
  color: white;
  padding: 18px;
  text-align: center;
  font-size: 28px;
  font-weight: bold;
}

.screen {
  padding: 30px;
  text-align: center;
}

button {
  cursor: pointer;
}
</style>