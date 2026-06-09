<script setup>
import { ref, onMounted } from 'vue'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'
import { db } from '../services/firebase'

const results = ref([])

async function loadResults() {
  const q = query(collection(db, 'results'), orderBy('score', 'desc'))
  const snapshot = await getDocs(q)

  results.value = snapshot.docs
    .map(doc => {
      return {
        id: doc.id,
        ...doc.data()
      }
    })
    .slice(0, 10)
}

onMounted(() => {
  loadResults()
})
</script>

<template>
  <div class="results-page">
    <h2>{{ $t('results') }}</h2>

    <table>
      <thead>
        <tr>
          <th>↓¹₉</th>
          <th>👤</th>
          <th>▦</th>
          <th>✔</th>
          <th>✖</th>
          <th>Σ</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(result, index) in results" :key="result.id">
          <td>{{ index + 1 }}</td>
          <td>{{ result.name }}</td>
          <td>{{ result.difficulty }}</td>
          <td>{{ result.correctCount }}</td>
          <td>{{ result.totalCount - result.correctCount }}</td>
          <td>{{ result.score }}</td>
        </tr>

        <tr v-for="emptyRow in 10 - results.length" :key="'empty-' + emptyRow">
          <td>&nbsp;</td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
      </tbody>
    </table>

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
.results-page {
  width: 520px;
  margin: 0 auto;
  min-height: calc(100vh - 140px);
  position: relative;
  text-align: center;
}

h2 {
  margin-top: 0;
  margin-bottom: 22px;
}

table {
  margin: 0 auto;
  border-collapse: collapse;
  background: transparent;
  color: inherit;
}

th,
td {
  border: 1px solid #333333;
  height: 34px;
  padding: 0 10px;
  text-align: center;
  font-size: 16px;
}

th {
  height: 42px;
  font-size: 18px;
  font-weight: bold;
}

td:nth-child(1),
th:nth-child(1) {
  width: 34px;
  padding: 0;
}

td:nth-child(2),
th:nth-child(2) {
  width: 130px;
}

td:nth-child(3),
th:nth-child(3),
td:nth-child(4),
th:nth-child(4),
td:nth-child(5),
th:nth-child(5),
td:nth-child(6),
th:nth-child(6) {
  width: 42px;
  padding: 0;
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