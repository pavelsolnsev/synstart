<template>
  <div class="m-stress-resist-binary" v-if="timeLeft">
    <div class="m-stress-resist-binary__head test-head">
      <h2 class="m-stress-resist-binary__title a-start-font-h2">
        {{ testName }}
      </h2>
      <div class="m-stress-resist-binary__timer timer">
        <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
        <div class="timer__text a-start-font-sm">
          {{ formattedTimeLeft }}
        </div>
      </div>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <div class="m-stress-resist-binary__content">
      <div class="m-stress-resist-binary__wrapper">
        <div class="m-stress-resist-binary__row m-stress-resist-binary__row--question">
          <div class="m-stress-resist-binary__text">
            {{ binary.questions[countPosition].text }}
          </div>
          <div class="m-stress-resist-binary__timer timer timer--mobile">
            <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
            <div class="timer__text a-start-font-sm">
              {{ formattedTimeLeft }}
            </div>
          </div>
        </div>
        <div class="m-stress-resist-binary__blocks">
          <div class="m-stress-resist-binary__blocks-wrapper top">
            <h6 class="m-stress-resist-binary__blocks-title">
              {{ binary.questions[countPosition].text }}
            </h6>
            <p class="m-stress-resist-binary__blocks-subtitle">{{ binary.questions[countPosition].description }}</p>
          </div>
          <div class="m-stress-resist-binary__blocks-wrapper">
            <div class="m-stress-resist-binary__blocks-variants">
              <div
                class="m-stress-resist-binary__blocks-variant"
                :class="{ active: selectedRespSymbol === variant.order }"
                v-for="variant in binary.questions[countPosition].answers"
                :key="variant.id"
                @click="selectPairAnswer(variant)"
              >
                <div class="m-stress-resist-binary__toggle" v-html="variant.value"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="m-stress-resist-binary__bottom">
          <AButton
            class="m-stress-resist-binary__btn-next a-button-start-xl"
            bgColor="accent"
            :disabled="selectedRespSymbol === null"
            label="Далее"
            @click="onNextClickHandler(selectedRespSymbol, binary.questions[countPosition].id)"
          />
          <span class="m-stress-resist-binary__tick a-start-font-sm">
            Вопрос {{ countPosition + 1 }} из {{ binary.questions.length }}
          </span>
        </div>
      </div>
    </div>
  </div>
  <MFail v-else :stageFailureData="stageFailureData" @nextLevel="nextLevel" />
</template>

<script>
import './m_stress_resist_binary.scss';
import { AButton } from '@cwespb/synergyui';
import MFail from '~/components/_ui/m_fail/m_fail';

export default {
  name: 'MStressResistBinary',

  components: {
    AButton,
    MFail,
  },

  props: {
    binary: {
      type: Object,
      default: () => {},
    },
  },

  data: () => ({
    selectedRespSymbol: null,
    results: [],
    testName: 'Уровень 1',
    count: null,
    countPosition: 0,
    timePassed: 0,
    timerInterval: null,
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
      return this.binary.execution_time - this.timePassed;
    },
  },

  watch: {
    progress() {
      this.$emit('binaryProgress', this.progress);
    },
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
      }
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedRespSymbol = variant.order;
    },
    onNextClickHandler(selectedRespSymbol, questionId) {
      if (this.countPosition < this.binary.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        const { id } = this.binary.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedRespSymbol,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedRespSymbol = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        const { id } = this.binary.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedRespSymbol,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedRespSymbol = null;
        this.countPosition = 0;
        this.$emit('endBinary', this.results);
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
      this.$emit('endBinary', this.results);
    },
  },

  mounted() {
    this.startTimer();
    this.count = this.binary.questions.length;
  },
};
</script>
