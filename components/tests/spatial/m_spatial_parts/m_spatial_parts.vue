<template>
  <div class="m-spatial-parts" v-if="timeLeft">
    <div class="m-spatial-parts__head test-head">
      <h2 class="m-spatial-parts__title a-start-font-h2">
        {{ testName }}
      </h2>
      <div class="m-spatial-parts__timer timer">
        <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
        <div class="timer__text a-start-font-sm">
          {{ formattedTimeLeft }}
        </div>
      </div>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template>
      <div class="m-spatial-parts__content">
        <div class="m-spatial-parts__wrapper">
          <div class="m-spatial-parts__row">
            <div class="m-spatial-parts__timer timer timer--mobile">
              <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
              <div class="timer__text a-start-font-sm">
                {{ formattedTimeLeft }}
              </div>
            </div>
          </div>
          <div class="m-spatial-parts__blocks">
            <div class="m-spatial-parts__blocks-wrapper top">
              <div class="m-spatial-parts__base-img">
                <img :src="parts.questions[countPosition].image" class="m-spatial-parts__img" />
              </div>
              <h6 class="m-spatial-parts__blocks-title">
                {{ parts.questions[countPosition].text }}
              </h6>
              <p class="m-spatial-parts__blocks-subtitle">{{ parts.questions[countPosition].description }}</p>
            </div>
            <div class="m-spatial-parts__blocks-wrapper">
              <div class="m-spatial-parts__blocks-variants">
                <div
                  class="m-spatial-parts__blocks-variant"
                  :class="{ active: selectedPartsSymbol === variant.order }"
                  v-for="variant in parts.questions[countPosition].answers"
                  :key="variant.id"
                  @click="selectPairAnswer(variant)"
                >
                  <div class="m-spatial-parts__blocks-variant-symbol select a-font_l-m">{{ variant.order }}</div>
                  <div class="m-spatial-parts__img-wrap">
                    <img :src="variant.value" class="m-spatial-parts__img" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="m-spatial-parts__bottom">
            <AButton
              class="m-spatial-parts__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedPartsSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedPartsSymbol, parts.questions[countPosition].id)"
            />
            <span class="m-spatial-parts__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ parts.questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
  <MFail v-else :stageFailureData="stageFailureData" @nextLevel="nextLevel" />
</template>

<script>
import './m_spatial_parts.scss';
import { AButton } from '@cwespb/synergyui';
import MFail from '~/components/_ui/m_fail/m_fail';

export default {
  name: 'MSpatialParts',

  components: {
    AButton,
    MFail,
  },

  props: {
    parts: {
      type: Object,
      default: () => {},
    },
  },

  data: () => ({
    selectedPartsSymbol: null,
    results: [],
    testName: 'Уровень 2',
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
      return this.parts.execution_time - this.timePassed;
    },
  },

  watch: {
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
      }
    },
    progress() {
      this.$emit('partsProgress', this.progress);
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedPartsSymbol = variant.order;
    },
    onNextClickHandler(selectedPartsSymbol, questionId) {
      const { id } = this.parts.questions[this.countPosition].answers.find(
        (answer) => answer.order === selectedPartsSymbol,
      );
      if (this.countPosition < this.parts.questions.length - 1) {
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
        this.$emit('endSpatialParts', this.results);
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
      this.$emit('endSpatialParts', this.results);
    },
  },

  mounted() {
    this.startTimer();
    this.count = this.parts.questions.length;
  },
};
</script>
