<template>
  <div class="m-logic-analogies">
    <div class="m-logic-analogies__head test-head">
      <h2 class="m-logic-analogies__title a-start-font-h2">
        <!-- {{ analogies.name }} -->
        Уровень 3
      </h2>
      <div class="m-logic-analogies__timer timer">
        <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
        <div class="timer__text a-start-font-sm">
          {{ formattedTimeLeft }}
        </div>
      </div>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template v-if="!startAnalogies">
      <div class="m-logic-analogies__content">
        <div class="m-logic-analogies__wrapper">
          <div class="m-logic-analogies__row m-logic-analogies__row-example">
            <div class="m-logic-analogies__text a-start-font-md-s" v-html="analogies.instruction"></div>
            <div class="m-logic-analogies__timer timer timer--mobile">
              <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
              <div class="timer__text a-start-font-sm">
                {{ formattedTimeLeft }}
              </div>
            </div>
          </div>
          <div class="m-logic-analogies__blocks m-logic-analogies__blocks-example">
            <div class="m-logic-analogies__blocks-wrapper">
              <div class="m-logic-analogies__blocks-pair">
                <template v-for="example in analogiesExamples">
                  <div class="wrapper" :key="example.id">
                    <span class="m-logic-analogies__blocks-pair-symbol a-font_h6"> {{ example.symbol }}.</span>
                    <h2 class="a-font_h6">
                      {{ example.example }}
                    </h2>
                  </div>
                </template>
              </div>
            </div>
          </div>
          <div class="m-logic-analogies__bottom">
            <AButton
              class="m-logic-analogies__btn-next a-button-start-xl"
              bgColor="accent"
              label="Окей, понятно"
              @click="startAnalogiesTest()"
            />
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div class="m-logic-analogies__content">
        <div class="m-logic-analogies__wrapper">
          <div class="m-logic-analogies__row">
            <div class="m-logic-analogies__text a-start-font-md-s">
              {{ analogies.questions[countPosition].text }}
            </div>
            <div class="m-logic-analogies__timer timer timer--mobile">
              <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
              <div class="timer__text a-start-font-sm">
                {{ formattedTimeLeft }}
              </div>
            </div>
          </div>
          <div class="m-logic-analogies__blocks">
            <div class="m-logic-analogies__blocks-wrapper">
              <div class="m-logic-analogies__blocks-pair">
                <h2 class="m-logic-analogies__blocks-pair-title">
                  {{ analogies.questions[countPosition].word_combination }}
                </h2>
              </div>
            </div>
            <div class="m-logic-analogies__blocks-wrapper">
              <h6 class="m-logic-analogies__blocks-subtitle a-font_h6">Варианты ответа:</h6>
              <div class="m-logic-analogies__blocks-variants">
                <div
                  class="m-logic-analogies__blocks-variant"
                  :class="{ active: selectedPairSymbol === variant.order }"
                  v-for="variant in analogies.questions[countPosition].answers"
                  :key="variant.id"
                  @click="selectPairAnswer(variant)"
                >
                  <div class="m-logic-analogies__blocks-variant-symbol a-font_l-m">{{ variant.order }}</div>
                  <span class="a-font_h6">{{ variant.value }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="m-logic-analogies__bottom">
            <AButton
              class="m-logic-analogies__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedPairSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedPairSymbol, analogies.questions[countPosition].id)"
            />
            <span class="m-logic-analogies__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ analogies.questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import './m_logic_analogies.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MLogicAnalogies',

  components: {
    AButton,
  },

  props: {
    analogies: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  data() {
    return {
      startAnalogies: false,

      selectedPairSymbol: null,
      results: [],

      timePassed: 0,
      timerInterval: null,

      count: null,
      countPosition: 0,

      analogiesExamples: [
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
      return this.analogies.execution_time - this.timePassed;
    },
  },

  watch: {
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
        this.$emit('endAnalogies', this.results);
      }
    },
    progress() {
      this.$emit('analogiesProgress', this.progress);
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedPairSymbol = variant.order;
    },
    onNextClickHandler(selectedPairSymbol, questionId) {
      if (this.countPosition < this.analogies.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        const { id } = this.analogies.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedPairSymbol,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPairSymbol = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        const { id } = this.analogies.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedPairSymbol,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPairSymbol = null;
        this.countPosition = 0;
        this.$emit('endAnalogies', this.results);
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
    startAnalogiesTest() {
      this.startAnalogies = true;
      this.startTimer();
    },
    abortTest() {
      this.$emit('abortTest');
    },
  },

  mounted() {
    this.count = this.analogies.questions.length;
  },
};
</script>
