<template>
  <div class="m-com">
    <div class="m-com__head test-head">
      <h2 class="m-com__title a-start-font-h2">
        {{ testName }}
      </h2>
      <div class="m-com__timer timer">
        <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
        <div class="timer__text a-start-font-sm">
          {{ formattedTimeLeft }}
        </div>
      </div>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template>
      <div class="m-com__content">
        <div class="m-com__wrapper">
          <div class="m-com__row">
            <div class="m-com__text">
              {{ comData[0].questions[countPosition].text }}
            </div>
            <div class="m-com__timer timer timer--mobile">
              <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
              <div class="timer__text a-start-font-sm">
                {{ formattedTimeLeft }}
              </div>
            </div>
          </div>
          <div class="m-com__blocks">
            <div class="m-com__blocks-wrapper top">
              <h6 class="m-com__blocks-title">
                {{ comData[0].questions[countPosition].text }}
              </h6>
            </div>
            <div class="m-com__blocks-wrapper">
              <div class="m-com__blocks-variants">
                <div
                  class="m-com__blocks-variant"
                  :class="{ active: selectedPairSymbol === variant.order }"
                  v-for="variant in comData[0].questions[countPosition].answers"
                  :key="variant.id"
                  @click="selectPairAnswer(variant)"
                >
                  <div class="m-com__blocks-variant-symbol select a-font_l-m">{{ variant.order }}</div>
                  <span class="m-com__span" v-html="variant.value"></span>
                </div>
              </div>
            </div>
          </div>
          <div class="m-com__bottom">
            <AButton
              class="m-com__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedPairSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedPairSymbol, comData[0].questions[countPosition].id)"
            />
            <span class="m-com__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ comData[0].questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import './m_communicativity.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MCommunicativity',

  components: {
    AButton,
  },

  props: {
    communicativity: {
      type: Object,
      default: () => {},
    },
    comData: {
      type: Array,
      default: () => [],
    },
  },

  data: () => ({
    startAnalogies: false,
    selectedPairSymbol: null,
    results: [],
    testName: 'Уровень 1',
    timePassed: 0,
    timerInterval: null,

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
      return this.communicativity.execution_time - this.timePassed;
    },
  },

  watch: {
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
        this.$emit('endCommunicativity', this.results);
      }
    },
    progress() {
      this.$emit('communicativityProgress', this.progress);
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedPairSymbol = variant.order;
    },
    onNextClickHandler(selectedPairSymbol, questionId) {
      const { id } = this.comData[0].questions[this.countPosition].answers.find(
        (answer) => answer.order === selectedPairSymbol,
      );
      if (this.countPosition < this.comData[0].questions.length - 1) {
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
        this.$emit('endCommunicativity', this.results);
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
    this.startTimer();
    this.count = this.comData[0].questions.length;
  },
};
</script>
