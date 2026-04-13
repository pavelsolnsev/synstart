<template>
  <div class="m-criticality-sequence" v-if="timeLeft">
    <div class="m-criticality-sequence__head test-head">
      <h2 class="m-criticality-sequence__title a-start-font-h2">Уровень {{ level }}</h2>
      <div class="m-criticality-sequence__timer timer">
        <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
        <div class="timer__text a-start-font-sm">
          {{ formattedTimeLeft }}
        </div>
      </div>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <div class="m-criticality-sequence__content">
      <div class="m-criticality-sequence__wrapper">
        <div class="m-criticality-sequence__row">
          <div class="m-criticality-sequence__display a-start-font-h2">
            <template v-for="(letter, index) in sequence.questions[countPosition].anagram">
              {{ `${letter.toUpperCase()}` }}
              {{ `${index === sequence.questions[countPosition].anagram.length - 1 ? '' : ','}` }}
            </template>
          </div>
        </div>

        <div class="m-criticality-sequence__row m-criticality-sequence__row--question">
          <div
            class="m-criticality-sequence__text a-start-font-md-s"
            v-html="sequence.questions[countPosition].text"
          ></div>
          <div class="m-criticality-sequence__timer timer timer--mobile">
            <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
            <div class="timer__text a-start-font-sm">
              {{ formattedTimeLeft }}
            </div>
          </div>
        </div>
        <div class="m-criticality-sequence__answers">
          <div
            class="m-criticality-sequence__answer a-start-font-md"
            v-for="answer in sequence.questions[countPosition].sequence"
            :key="answer.id"
          >
            {{ answer }}
          </div>
          <AInput class="m-criticality-sequence__input a-start-font-h2" v-model="firstSequenceInput" />
        </div>
        <div class="m-criticality-sequence__bottom">
          <AButton
            class="m-criticality-sequence__btn-next a-button-start-xl"
            bgColor="accent"
            :disabled="isNextButtonDisabled"
            label="Далее"
            @click="onNextClickHandler(firstSequenceInput, sequence.questions[countPosition].id)"
          />
          <span class="m-criticality-sequence__tick a-start-font-sm">
            Вопрос {{ countPosition + 1 }} из {{ sequence.questions.length }}
          </span>
        </div>
      </div>
    </div>
  </div>
  <MFail v-else :stageFailureData="stageFailureData" @nextLevel="nextLevel" />
</template>

<script>
import './m_criticality_sequence.scss';
import { AButton } from '@cwespb/synergyui';
import AInput from '~/components/_ui/a_input/a_input';
import MFail from '~/components/_ui/m_fail/m_fail';

export default {
  name: 'MLogicSequence',

  components: {
    AButton,
    AInput,
    MFail,
  },

  props: {
    level: {
      type: String,
      default: '',
    },
    sequence: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  data() {
    return {
      firstSequenceInput: null,
      secondSequenceInput: null,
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
    isNextButtonDisabled() {
      return !this.firstSequenceInput;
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
      return this.sequence.execution_time - this.timePassed;
    },
  },

  watch: {
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
      }
    },
    progress() {
      this.$emit('sequenceProgress', this.progress);
    },
  },

  methods: {
    onNextClickHandler(firstAnswer, questionId) {
      if (this.countPosition < this.sequence.questions.length - 1) {
        this.countPosition += 1;
        const question = {};
        question.questionId = questionId;
        question.answer = firstAnswer;
        this.results.push(question);
        this.firstSequenceInput = null;
        this.secondSequenceInput = null;
      } else {
        const question = {};
        question.questionId = questionId;
        question.answer = firstAnswer;
        this.results.push(question);
        this.firstSequenceInput = null;
        this.secondSequenceInput = null;
        this.countPosition = 0;
        this.$emit('endSequence', this.results);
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
      this.$emit('endSequence', this.results);
    },
  },

  mounted() {
    this.count = this.sequence.questions.length;
    this.startTimer();
  },
};
</script>
