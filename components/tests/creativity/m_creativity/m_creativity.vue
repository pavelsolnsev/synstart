<template>
  <div class="m-creativity">
    <div class="m-creativity__head test-head">
      <h2 class="m-creativity__title a-start-font-h2">
        {{ testName }}
      </h2>
      <div class="m-logic-analogies__timer timer">
        <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
        <div class="timer__text a-start-font-sm">
          {{ formattedTimeLeft }}
        </div>
      </div>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template>
      <div class="m-creativity__content" v-if="questions.length">
        <div class="m-creativity__wrapper">
          <div class="m-creativity__row">
            <div class="m-creativity__timer timer timer--mobile">
              <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
              <div class="timer__text a-start-font-sm">
                {{ formattedTimeLeft }}
              </div>
            </div>
          </div>
          <div class="m-creativity__question" :class="{ close: showAnswer }">
            <div v-if="questions[countPosition].type" class="m-creativity__question-variant">
              <div class="m-creativity__img-wrapper">
                <img :src="questions[countPosition].image" />
              </div>
              <p class="m-creativity__description" v-html="questions[countPosition].description"></p>
            </div>
            <AButton
              v-if="questions[countPosition].type"
              class="m-creativity__btn-step"
              bgColor="accent"
              label="Ага, представил"
              @click="showAnswers"
            />
          </div>

          <div class="m-creativity__blocks" v-if="showAnswer === true">
            <div class="m-creativity__blocks-wrapper top">
              <h6 class="m-creativity__blocks-title">
                {{ questions[countPosition].text }}
              </h6>
            </div>
            <div class="m-creativity__blocks-wrapper">
              <div class="m-creativity__blocks-variants">
                <template v-for="variant in questions[countPosition].answers">
                  <div
                    v-if="questions[countPosition].type"
                    class="m-creativity__blocks-variant"
                    :class="{ active: selectedPairSymbol === variant.order }"
                    :key="variant.id"
                    @click="selectPairAnswer(variant)"
                  >
                    <span class="m-creativity__span" v-html="variant.value"></span>
                  </div>
                </template>
              </div>
            </div>
          </div>
          <div class="m-creativity__bottom" v-if="showAnswer === true">
            <AButton
              v-if="questions[countPosition].type"
              class="m-creativity__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedPairSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedPairSymbol, questions[countPosition].id)"
            />
            <span class="m-creativity__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import './m_creativity.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MCreativity',

  components: {
    AButton,
  },

  props: {
    creativity: {
      type: Object,
      default: () => {},
    },
  },

  data: () => ({
    startAnalogies: false,
    selectedPairSymbol: null,
    selectedMultipleSymbol: null,
    sequenceMultipleAnswers: [],
    showAnswer: false,
    order: 0,
    results: [],
    timePassed: 0,
    timerInterval: null,
    questions: [],
    testName: 'Уровень 2',

    count: null,
    countPosition: 0,
  }),

  computed: {
    progress() {
      return (this.countPosition / this.count) * 100;
    },
    formattedTimeLeft() {
      const { timeLeft } = this;
      const minutes = Math.floor(timeLeft / 60);
      let seconds = timeLeft % 60;

      if (seconds < 10) {
        seconds = `0${seconds}`;
      }

      return `${minutes}:${seconds}`;
    },
    timeLeft() {
      return this.creativity.execution_time - this.timePassed;
    },
  },

  watch: {
    progress() {
      this.$emit('digitalProgress', this.progress);
    },
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
        this.$emit('endDigitalHandler', this.results);
      }
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedPairSymbol = variant.order;
    },
    showAnswers() {
      this.showAnswer = true;
    },
    onNextClickHandler(selectedPairSymbol, questionId) {
      this.showAnswer = false;
      const { id } = this.creativity.questions[this.countPosition].answers.find(
        (answer) => answer.order === selectedPairSymbol,
      );
      if (this.countPosition < this.creativity.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPairSymbol = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPairSymbol = null;
        this.countPosition = 0;
        this.$emit('endDigitalHandler', this.results);
      }
    },
    onTimesUp() {
      clearInterval(this.timerInterval);
    },
    startTimer() {
      this.timerInterval = setInterval(() => {
        this.timePassed += 1;
      }, 1000);
    },
    abortTest() {
      this.$emit('abortTest');
    },
  },

  mounted() {
    this.count = this.creativity.questions.length;

    this.questions = [...this.creativity.questions];
    this.startTimer();
  },
};
</script>
