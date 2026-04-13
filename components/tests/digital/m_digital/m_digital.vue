<template>
  <div class="m-digital">
    <div class="m-digital__head test-head">
      <h2 class="m-digital__title a-start-font-h2">
        {{ testName }}
      </h2>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template>
      <div class="m-digital__content" v-if="questions.length">
        <div class="m-digital__wrapper">
          <div class="m-digital__row">
            <div class="m-digital__text">
              {{ questions[countPosition].text }}
            </div>
          </div>
          <div class="m-digital__blocks">
            <div class="m-digital__blocks-wrapper top">
              <h6 class="m-digital__blocks-title">
                {{ questions[countPosition].text }}
              </h6>
            </div>
            <div class="m-digital__blocks-wrapper">
              <div class="m-digital__blocks-variants">
                <template v-for="variant in questions[countPosition].answers">
                  <div
                    v-if="questions[countPosition].type === 'SM'"
                    class="m-digital__blocks-variant"
                    :class="{ active: selectedPairSymbol === variant.order }"
                    :key="variant.id"
                    @click="selectPairAnswer(variant)"
                  >
                    <div class="m-digital__blocks-variant-symbol select a-font_l-m">{{ variant.symbol }}</div>
                    <span class="m-digital__span" v-html="variant.value"></span>
                  </div>

                  <div
                    v-if="questions[countPosition].type === 'RS'"
                    class="m-digital__blocks-variant"
                    :class="{ active: variant.active }"
                    :style="{ order: variant.order }"
                    :key="variant.id"
                    @click="selectMultipleAnswer(variant)"
                  >
                    <div class="m-digital__blocks-variant-symbol select a-font_l-m">
                      <div class="m-digital__blocks-symbol-check">{{ variant.order }}</div>
                    </div>
                    <span class="m-digital__span" v-html="variant.value"></span>
                  </div>
                </template>
              </div>
            </div>
          </div>
          <div class="m-digital__bottom">
            <AButton
              v-if="questions[countPosition].type === 'SM'"
              class="m-digital__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedPairSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedPairSymbol, questions[countPosition].id)"
            />
            <AButton
              v-if="questions[countPosition].type === 'RS'"
              class="m-digital__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="questions[countPosition].answers.length > this.sequenceMultipleAnswers.length"
              label="Далее"
              @click="onNextClickMultiAnswers(questions[countPosition].id)"
            />
            <span class="m-digital__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import './m_digital.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MDigital',

  components: {
    AButton,
  },

  props: {
    digital: {
      type: Object,
      default: () => {},
    },
  },

  data: () => ({
    startAnalogies: false,
    selectedPairSymbol: null,
    selectedMultipleSymbol: null,
    sequenceMultipleAnswers: [],
    order: 0,
    results: [],
    questions: [],
    testName: 'Уровень 1',

    count: null,
    countPosition: 0,
  }),

  computed: {
    progress() {
      return (this.countPosition / this.count) * 100;
    },
  },

  watch: {
    progress() {
      this.$emit('digitalProgress', this.progress);
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedPairSymbol = variant.order;
    },
    selectMultipleAnswer(variant) {
      const copyVariant = variant;
      copyVariant.active = !copyVariant.active;
      const isExistInList = this.sequenceMultipleAnswers.some((answer) => answer === variant);
      if (isExistInList) {
        this.sequenceMultipleAnswers = this.sequenceMultipleAnswers.filter((answer) => answer !== variant);
        this.sequenceMultipleAnswers.forEach((answer, i) => {
          const copyAnswer = answer;
          copyAnswer.order = i + 1;
        });
        copyVariant.order = 100;
      } else {
        this.sequenceMultipleAnswers.push(variant);
        copyVariant.order = this.sequenceMultipleAnswers.findIndex((answer) => answer === variant) + 1;
      }
    },
    onNextClickHandler(selectedPairSymbol, questionId) {
      const { id } = this.digital.questions[this.countPosition].answers.find(
        (answer) => answer.order === selectedPairSymbol,
      );
      if (this.countPosition < this.digital.questions.length - 1) {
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

    onNextClickMultiAnswers(questionId) {
      if (this.countPosition < this.digital.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        const answers = this.sequenceMultipleAnswers.map((answer) => answer.id);
        question.answer = answers;
        this.results.push(question);
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        const answers = this.sequenceMultipleAnswers.map((answer) => answer.id);
        question.answer = answers;
        this.results.push(question);
        this.countPosition = 0;
        this.$emit('endDigitalHandler', this.results);
      }
    },
    abortTest() {
      this.$emit('abortTest');
    },
  },

  mounted() {
    this.count = this.digital.questions.length;

    this.questions = [...this.digital.questions];
    this.questions.forEach((question) => {
      question.answers.forEach((answer) => {
        if (question.type === 'RS') {
          this.$set(answer, 'active', false);
          this.$set(answer, 'order', 100);
        }
      });
    });
  },
};
</script>
