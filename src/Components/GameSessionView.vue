<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps(['settings'])
const emit = defineEmits(['finishByTime', 'finishManual', 'back', 'openSettings'])

const numberOne = ref(1)
const numberTwo = ref(1)
const answers = ref([])
const correctAnswer = ref(1)
const correctCount = ref(0)
const totalCount = ref(0)
const locked = ref(false)
const selectedAnswer = ref(null)
const timeLeft = ref(60)
const timer = ref(null)

const score = computed(() => {
  return Number(props.settings.difficulty) * correctCount.value
})

const timerWidth = computed(() => {
  return timeLeft.value / 60 * 100 + '%'
})

function randomNumber() {
  return Math.floor(Math.random() * Number(props.settings.difficulty)) + 1
}

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5)
}

function createTask() {
  locked.value = false
  selectedAnswer.value = null

  numberOne.value = randomNumber()
  numberTwo.value = randomNumber()
  correctAnswer.value = numberOne.value * numberTwo.value

  const wrongAnswers = []

  while (wrongAnswers.length < 3) {
    const nearOne = numberOne.value + Math.floor(Math.random() * 5) - 2
    const nearTwo = numberTwo.value + Math.floor(Math.random() * 5) - 2

    if (nearOne > 0 && nearTwo > 0) {
      const wrong = nearOne * nearTwo

      if (wrong !== correctAnswer.value && !wrongAnswers.includes(wrong)) {
        wrongAnswers.push(wrong)
      }
    }
  }

  answers.value = shuffle([correctAnswer.value, ...wrongAnswers])
}

function finishByTime() {
  clearInterval(timer.value)

  emit('finishByTime', {
    correctCount: correctCount.value,
    totalCount: totalCount.value,
    score: score.value,
    difficulty: Number(props.settings.difficulty)
  })
}

function finishManual() {
  clearInterval(timer.value)
  emit('finishManual')
}

function chooseAnswer(answer) {
  if (locked.value) {
    return
  }

  locked.value = true
  selectedAnswer.value = answer
  totalCount.value = totalCount.value + 1

  if (answer === correctAnswer.value) {
    correctCount.value = correctCount.value + 1

    setTimeout(() => {
      createTask()
    }, 1000)
  } else {
    setTimeout(() => {
      createTask()
    }, 3000)
  }
}

function answerClass(answer) {
  if (!locked.value) {
    return 'answer-card'
  }

  if (answer === correctAnswer.value) {
    return 'answer-card correct'
  }

  if (answer === selectedAnswer.value) {
    return 'answer-card wrong'
  }

  return 'answer-card'
}

onMounted(() => {
  createTask()

  timer.value = setInterval(() => {
    timeLeft.value = timeLeft.value - 1

    if (timeLeft.value <= 0) {
      finishByTime()
    }
  }, 1000)
})

onUnmounted(() => {
  clearInterval(timer.value)
})
</script>

<template>
  <div class="session-page">
    <button class="finish-button" @click="finishManual">
      {{ $t('finishGame') }}
    </button>

    <div class="timer">
      <div class="timer-line" :style="{ width: timerWidth }"></div>
    </div>

    <div class="info-row">
      <div class="info-block">
        <div class="label">{{ $t('yourTask') }}</div>
        <div class="task">{{ numberOne }} × {{ numberTwo }}</div>
      </div>

      <div class="info-block right">
        <div class="label">{{ $t('yourPoints') }}</div>
        <div class="score">{{ score }}</div>
      </div>
    </div>

    <div class="answers">
      <button
        v-for="answer in answers"
        :key="answer"
        :class="answerClass(answer)"
        @click="chooseAnswer(answer)"
      >
        {{ answer }}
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
.session-page {
  width: 360px;
  min-height: calc(100vh - 140px);
  margin: 0 auto;
  position: relative;
  text-align: center;
}

.finish-button {
  width: 230px;
  height: 45px;
  margin-bottom: 12px;
  border: 1px solid #dddddd;
  border-radius: 5px;
  background: white;
  font-size: 16px;
  font-weight: bold;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.16);
}

.timer {
  width: 330px;
  height: 23px;
  margin: 0 auto 20px;
  border: 1px solid #d2d2d2;
  border-radius: 4px;
  background: white;
  overflow: hidden;
}

.timer-line {
  height: 100%;
  background: #777777;
  transition: width 1s linear;
}

.info-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 18px;
  text-align: left;
}

.info-block {
  width: 150px;
}

.info-block.right {
  text-align: center;
}

.label {
  font-size: 16px;
  margin-bottom: 10px;
}

.task {
  font-size: 36px;
  font-weight: bold;
}

.score {
  font-size: 36px;
  font-weight: bold;
  color: #bdbdbd;
}

.answers {
  display: grid;
  grid-template-columns: 140px 140px;
  gap: 12px;
  justify-content: center;
}

.answer-card {
  width: 140px;
  height: 128px;
  border: 1px solid #dddddd;
  border-radius: 14px;
  background: white;
  color: #333333;
  font-size: 48px;
  font-weight: bold;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.16);
}

.correct {
  background: #4caf50;
  color: white;
}

.wrong {
  background: #d94343;
  color: white;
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