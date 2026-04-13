<template>
  <div class="m-spatial" v-if="timeLeft">
    <div class="m-spatial__head test-head">
      <h2 class="m-spatial__title a-start-font-h2">
        {{ testName }}
      </h2>
      <div class="m-spatial__timer timer">
        <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
        <div class="timer__text a-start-font-sm">
          {{ formattedTimeLeft }}
        </div>
      </div>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template>
      <div class="m-spatial__content">
        <div class="m-spatial__wrapper">
          <div class="m-spatial__row">
            <div class="m-spatial__timer timer timer--mobile">
              <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
              <div class="timer__text a-start-font-sm">
                {{ formattedTimeLeft }}
              </div>
            </div>
          </div>
          <div class="m-spatial__blocks">
            <div class="m-spatial__figure-img" v-if="spatial.questions[countPosition].image">
              <img :src="spatial.questions[countPosition].image" />
            </div>
            <div class="m-spatial__blocks-wrapper top">
              <h6 class="m-spatial__blocks-title">
                {{ spatial.questions[countPosition].text }}
              </h6>
              <p class="m-spatial__blocks-subtitle">{{ spatial.questions[countPosition].description }}</p>
            </div>
            <div class="m-spatial__blocks-wrapper">
              <div class="m-spatial__blocks-variants">
                <div
                  class="m-spatial__blocks-variant"
                  :class="{ active: selectedSpatialSymbol === variant.order }"
                  v-for="variant in spatial.questions[countPosition].answers"
                  :key="variant.id"
                  @click="selectPairAnswer(variant)"
                >
                  <div class="m-spatial__blocks-variant-symbol select a-font_l-m">{{ variant.order }}</div>
                  <img :src="variant.value" class="m-spatial__img" />
                </div>
              </div>
            </div>
          </div>
          <div class="m-spatial__bottom">
            <AButton
              class="m-spatial__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedSpatialSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedSpatialSymbol, spatial.questions[countPosition].id)"
            />
            <span class="m-spatial__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ spatial.questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
  <MFail v-else :stageFailureData="stageFailureData" @nextLevel="nextLevel" />
</template>

<script>
import './m_spatial_figure.scss';
import { AButton } from '@cwespb/synergyui';
import MFail from '~/components/_ui/m_fail/m_fail';

export default {
  name: 'MSpatialFigure',

  components: {
    AButton,
    MFail,
  },

  props: {
    spatial: {
      type: Object,
      default: () => {},
    },
  },

  data: () => ({
    selectedSpatialSymbol: null,
    results: [],
    testName: 'Уровень 1',
    timePassed: 0,
    timerInterval: null,
    count: null,
    countPosition: 0,
    stageFailureData: {
      title: 'Время вышло!',
      subtitle: 'Переходи к следующему этапу',
    },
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
      return this.spatial.execution_time - this.timePassed;
    },
  },

  watch: {
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
      }
    },
    progress() {
      this.$emit('spatialProgress', this.progress);
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedSpatialSymbol = variant.order;
    },
    onNextClickHandler(selectedSpatialSymbol, questionId) {
      const { id } = this.spatial.questions[this.countPosition].answers.find(
        (answer) => answer.order === selectedSpatialSymbol,
      );
      if (this.countPosition < this.spatial.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        question.answer = Number(id);
        this.results.push(question);
        this.selectedSpatialSymbol = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        question.answer = Number(id);
        this.results.push(question);
        this.selectedSpatialSymbol = null;
        this.countPosition = 0;
        this.$emit('endSpatial', this.results);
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
    nextLevel() {
      this.$emit('endSpatial', this.results);
    },
  },

  mounted() {
    this.startTimer();
    this.count = this.spatial.questions.length;
  },
};
</script>
