<template>
  <div class="m-spatial-cube">
    <div class="m-spatial-cube__head test-head">
      <h2 class="m-spatial-cube__title a-start-font-h2">
        {{ testName }}
      </h2>
      <div class="m-spatial-cube__timer timer">
        <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
        <div class="timer__text a-start-font-sm">
          {{ formattedTimeLeft }}
        </div>
      </div>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template>
      <div class="m-spatial-cube__content">
        <div class="m-spatial-cube__wrapper">
          <div class="m-spatial-cube__row">
            <div class="m-spatial-cube__timer timer timer--mobile">
              <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
              <div class="timer__text a-start-font-sm">
                {{ formattedTimeLeft }}
              </div>
            </div>
          </div>
          <div class="m-spatial-cube__blocks">
            <div class="m-spatial-cube__blocks-wrapper top">
              <div class="m-spatial-parts__base-img">
                <img :src="cube.questions[countPosition].image" class="m-spatial-parts__img" />
              </div>
              <h6 class="m-spatial-cube__blocks-title">
                {{ cube.questions[countPosition].text }}
              </h6>
              <p class="m-spatial-cube__blocks-subtitle">{{ cube.questions[countPosition].description }}</p>
            </div>
            <div class="m-spatial-cube__blocks-wrapper">
              <div class="m-spatial-cube__blocks-variants">
                <div
                  class="m-spatial-cube__blocks-variant"
                  :class="{ active: selectedPartsSymbol === variant.order }"
                  v-for="variant in cube.questions[countPosition].answers"
                  :key="variant.id"
                  @click="selectPairAnswer(variant)"
                >
                  <div class="m-spatial-cube__blocks-variant-symbol select a-font_l-m">{{ variant.order }}</div>
                  <div class="m-spatial-cube__img-wrap">
                    <img :src="variant.value" class="m-spatial-cube__img" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="m-spatial-cube__bottom">
            <AButton
              class="m-spatial-cube__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedPartsSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedPartsSymbol, cube.questions[countPosition].id)"
            />
            <span class="m-spatial-cube__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ cube.questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import './m_spatial_cube.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MSpatialCube',

  components: {
    AButton,
  },

  props: {
    cube: {
      type: Object,
      default: () => {},
    },
  },

  data: () => ({
    selectedPartsSymbol: null,
    results: [],
    testName: 'Уровень 3',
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
      return this.cube.execution_time - this.timePassed;
    },
  },

  watch: {
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
        this.$emit('endSpatialCube', this.results);
      }
    },
    progress() {
      this.$emit('cubeProgress', this.progress);
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedPartsSymbol = variant.order;
    },
    onNextClickHandler(selectedPartsSymbol, questionId) {
      const { id } = this.cube.questions[this.countPosition].answers.find(
        (answer) => answer.order === selectedPartsSymbol,
      );
      if (this.countPosition < this.cube.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPartsSymbol = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPartsSymbol = null;
        this.countPosition = 0;
        this.$emit('endSpatialCube', this.results);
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
    this.count = this.cube.questions.length;
  },
};
</script>
