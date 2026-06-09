<script setup>
import { ref, onMounted } from 'vue'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../services/firebase'

const props = defineProps(['result'])

const name = ref('')
const saved = ref(false)

async function saveResult() {
  localStorage.setItem('playerName', name.value)

  await addDoc(collection(db, 'results'), {
    name: name.value,
    correctCount: props.result.correctCount,
    totalCount: props.result.totalCount,
    score: props.result.score,
    difficulty: props.result.difficulty,
    createdAt: new Date()
  })

  saved.value = true
}

onMounted(() => {
  const savedName = localStorage.getItem('playerName')

  if (savedName) {
    name.value = savedName
  }
})
</script>

<template>
  <div class="save-page">
    <button class="top-button" @click="$emit('startGame')">
      {{ $t('startGame') }}
    </button>

    <div class="stats-row">
      <div class="stats-block">
        <div class="label">{{ $t('correctAnswers') }}</div>
        <div class="big-number">
          {{ result.correctCount }} / {{ result.totalCount }}
        </div>
      </div>

      <div class="stats-block">
        <div class="label">{{ $t('yourPoints') }}</div>
        <div class="big-number">
          {{ result.score }}
        </div>
      </div>
    </div>

    <div v-if="!saved" class="save-form">
      <input v-model="name" :placeholder="$t('name')">

      <button @click="saveResult">
        {{ $t('saveResults') }}
      </button>
    </div>

    <div v-else>
      <button class="top-button" @click="$emit('openResults')">
        {{ $t('results') }}
      </button>
    </div>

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
.save-page {
  width: 360px;
  min-height: calc(100vh - 140px);
  margin: 0 auto;
  position: relative;
  text-align: center;
}

.top-button {
  width: 230px;
  height: 45px;
  margin-bottom: 26px;
  border: 1px solid #dddddd;
  border-radius: 5px;
  background: white;
  font-size: 16px;
  font-weight: bold;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.16);
}

.stats-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 36px;
}

.stats-block {
  width: 160px;
  text-align: left;
}

.stats-block:last-child {
  text-align: center;
}

.label {
  font-size: 16px;
  margin-bottom: 12px;
}

.big-number {
  font-size: 36px;
  font-weight: bold;
}

.save-form input {
  width: 320px;
  height: 52px;
  margin-bottom: 20px;
  border: 1px solid #dddddd;
  border-radius: 5px;
  text-align: center;
  font-size: 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.16);
}

.save-form button {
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