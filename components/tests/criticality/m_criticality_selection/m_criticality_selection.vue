<template>
  <div class="m-criticality-selection">
    <div class="m-criticality-selection__head test-head">
      <h2 class="m-criticality-selection__title a-start-font-h2">Уровень {{ level }}</h2>
      <div class="m-criticality-selection__timer timer">
        <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
        <div class="timer__text a-start-font-sm">
          {{ formattedTimeLeft }}
        </div>
      </div>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <div class="m-criticality-selection__content">
      <div class="m-criticality-selection__wrapper">
        <div class="m-criticality-selection__row">
          <div class="m-criticality-selection__text a-start-font-md">
            {{ selection.questions[countPosition].text }}
          </div>
          <div class="m-criticality-selection__timer timer timer--mobile">
            <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
            <div class="timer__text a-start-font-sm">
              {{ formattedTimeLeft }}
            </div>
          </div>
        </div>
        <div class="m-criticality-selection__blocks">
          <div class="m-criticality-selection__blocks-wrapper mobile">
            <h6
              class="m-criticality-selection__blocks-title a-start-font-md"
              v-html="selection.questions[countPosition].text"
            ></h6>
          </div>
          <div class="m-criticality-selection__blocks-wrapper">
            <div class="m-criticality-selection__blocks-variants">
              <div
                class="m-criticality-selection__blocks-variant"
                :class="{ active: selectedPairSymbol === variant.order }"
                v-for="(variant, idx) in selection.questions[countPosition].answers"
                :key="variant.id"
                @click="selectPairAnswer(variant)"
              >
                <div class="m-criticality-selection__blocks-variant-symbol a-font_l-m">
                  {{ getAlphabet(idx).toUpperCase() }}
                </div>
                <span class="a-start-font-md-s">{{ variant.value }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="m-criticality-selection__bottom">
          <AButton
            class="m-criticality-selection__btn-next a-button-start-xl"
            bgColor="accent"
            :disabled="selectedPairSymbol === null"
            label="Далее"
            @click="onNextClickHandler(selectedPairSymbol, selection.questions[countPosition].id)"
          />
          <span class="m-criticality-selection__tick a-start-font-sm">
            Вопрос {{ countPosition + 1 }} из {{ selection.questions.length }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import './m_criticality_selection.scss';
import { AButton } from '@cwespb/synergyui';
import getAlphabet from '~/assets/js/alphabet';

export default {
  name: 'MLogicselection',

  components: {
    AButton,
  },

  props: {
    selection: {
      type: Object,
      default() {
        return {};
      },
    },
    level: {
      type: String,
      default: '',
    },
  },

  data() {
    return {
      selectedPairSymbol: null,
      results: [],

      timePassed: 0,
      timerInterval: null,

      count: null,
      countPosition: 0,

      selectionExamples: [
        { id: 1, example: 'Овца — стадо (часть — целое)', symbol: 'A' },
        { id: 2, example: 'Малина — ягода (род — вид)', symbol: 'Б' },
        { id: 3, example: 'Море — океан (маленькое — большое)', symbol: 'В' },
        { id: 4, example: 'Свет — темнота (антонимы)', symbol: 'Г' },
        { id: 5, example: 'Отравление — смерть (причина — следствие)', symbol: 'Д' },
        { id: 6, example: 'Враг — неприятель (синонимы)', symbol: 'Е' },
      ],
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
      return this.selection.execution_time - this.timePassed;
    },
  },

  watch: {
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
        this.$emit('endSelection', this.results);
      }
    },
    progress() {
      this.$emit('selectionProgress', this.progress);
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedPairSymbol = variant.order;
    },
    onNextClickHandler(selectedPairSymbol, questionId) {
      const { id } = this.selection.questions[this.countPosition].answers.find(
        (answer) => answer.order === selectedPairSymbol,
      );
      if (this.countPosition < this.selection.questions.length - 1) {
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
        this.$emit('endSelection', this.results);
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
    getAlphabet,
    abortTest() {
      this.$emit('abortTest');
    },
  },

  mounted() {
    this.count = this.selection.questions.length;
    this.startTimer();
  },
};
</script>
