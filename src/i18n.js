import { createI18n } from 'vue-i18n'

const messages = {
  et: {
    game: 'Mäng',
    results: 'Tulemused',
    settings: 'Sätted',
    home: 'Esileht',
    startGame: 'Alusta mängu',
    finishGame: 'Lõpeta mäng',
    difficulty: 'Keerukus',
    language: 'Keel',
    theme: 'Teema',
    light: 'Hele',
    dark: 'Tume',
    yourTask: 'Teie ülesanne',
    yourPoints: 'Teie punktid',
    correctAnswers: 'Õigeid vastusi',
    name: 'Nimi',
    saveResults: 'Salvesta tulemused'
  },
  en: {
    game: 'Game',
    results: 'Results',
    settings: 'Settings',
    home: 'Home',
    startGame: 'Start game',
    finishGame: 'Finish game',
    difficulty: 'Difficulty',
    language: 'Language',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    yourTask: 'Your task',
    yourPoints: 'Your points',
    correctAnswers: 'Correct answers',
    name: 'Name',
    saveResults: 'Save results'
  },
  ru: {
    game: 'Игра',
    results: 'Результаты',
    settings: 'Настройки',
    home: 'Главная',
    startGame: 'Начать игру',
    finishGame: 'Закончить игру',
    difficulty: 'Сложность',
    language: 'Язык',
    theme: 'Тема',
    light: 'Светлая',
    dark: 'Тёмная',
    yourTask: 'Ваше задание',
    yourPoints: 'Ваши очки',
    correctAnswers: 'Правильные ответы',
    name: 'Имя',
    saveResults: 'Сохранить результаты'
  }
}

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: 'et',
  fallbackLocale: 'et',
  messages
})

export default i18n