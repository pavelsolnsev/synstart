<template>
  <div class="m-logic-figures" v-if="timeLeft">
    <div class="m-logic-figures__head test-head">
      <h2 class="m-logic-figures__title a-start-font-h2">
        <!-- {{ figures.name }} -->
        Уровень 2
      </h2>
      <div class="m-logic-figures__timer timer">
        <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
        <div class="timer__text a-start-font-sm">
          {{ formattedTimeLeft }}
        </div>
      </div>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <div class="m-logic-figures__content">
      <div class="m-logic-figures__wrapper">
        <div class="m-logic-figures__row">
          <div class="m-logic-figures__text a-start-font-md-s">
            {{ figures.questions[countPosition].text }}
          </div>
          <div class="m-logic-figures__timer timer timer--mobile">
            <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
            <div class="timer__text a-start-font-sm">
              {{ formattedTimeLeft }}
            </div>
          </div>
        </div>
        <div class="m-logic-figures__blocks">
          <div class="m-logic-figures__blocks-wrapper m-logic-figures__blocks-wrapper-left">
            <h6 class="m-logic-figures__blocks-title a-font_h6">{{ figures.questions[countPosition].text }}</h6>
            <div class="m-logic-figures__blocks-figures">
              <div
                class="m-logic-figures__blocks-figure"
                v-for="figure in figures.questions[countPosition].figures"
                :key="figure.id"
              >
                <img :src="figure.image" alt="figure" />
              </div>
              <div class="m-logic-figures__blocks-figure m-logic-figures__blocks-figure-empty"></div>
            </div>
          </div>
          <div class="m-logic-figures__blocks-wrapper">
            <h6 class="m-logic-figures__blocks-subtitle a-font_h6">Варианты ответа:</h6>
            <div class="m-logic-figures__blocks-variants">
              <div
                class="m-logic-figures__blocks-variant"
                :class="{ active: selectedPictureSymbol === variant.order }"
                v-for="variant in figures.questions[countPosition].answers"
                :key="variant.id"
                @click="selectPictureAnswer(variant)"
              >
                <div class="m-logic-figures__blocks-variant-symbol a-font_l-m">{{ variant.order }}</div>
                <img :src="variant.value" alt="variant" />
              </div>
            </div>
          </div>
        </div>
        <div class="m-logic-figures__bottom">
          <AButton
            class="m-logic-figures__btn-next a-button-start-xl"
            bgColor="accent"
            :disabled="selectedPictureSymbol === null"
            label="Далее"
            @click="onNextClickHandler(selectedPictureSymbol, figures.questions[countPosition].id)"
          />
          <span class="m-logic-figures__tick a-start-font-sm">
            Вопрос {{ countPosition + 1 }} из {{ figures.questions.length }}
          </span>
        </div>
      </div>
    </div>
  </div>
  <MFail v-else :stageFailureData="stageFailureData" @nextLevel="nextLevel" />
</template>

<script>
import './m_logic_figures.scss';
import { AButton } from '@cwespb/synergyui';
import MFail from '~/components/_ui/m_fail/m_fail';

export default {
  name: 'MLogicFigures',

  components: {
    AButton,
    MFail,
  },

  props: {
    figures: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  data() {
    return {
      selectedPictureSymbol: null,
      results: [],

      timePassed: 0,
      timerInterval: null,

      count: null,
      countPosition: 0,
      stageFailureData: {
        title: 'Время вышло!',
        subtitle: 'Переходи к следующему этапу',
      },
    };
  },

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
      return this.figures.execution_time - this.timePassed;
    },
  },

  watch: {
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
      }
    },
    progress() {
      this.$emit('figuresProgress', this.progress);
    },
  },

  methods: {
    selectPictureAnswer(variant) {
      this.selectedPictureSymbol = variant.order;
    },
    onNextClickHandler(selectedPictureSymbol, questionId) {
      if (this.countPosition < this.figures.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        const { id } = this.figures.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedPictureSymbol,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPictureSymbol = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        const { id } = this.figures.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedPictureSymbol,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPictureSymbol = null;
        this.countPosition = 0;
        this.$emit('endFigures', this.results);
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
      this.$emit('endFigures', this.results);
    },
  },

  mounted() {
    this.count = this.figures.questions.length;
    this.startTimer();
  },
};
</script>
