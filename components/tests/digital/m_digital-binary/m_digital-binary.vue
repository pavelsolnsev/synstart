<template>
  <div class="m-digital-binary">
    <div class="m-digital-binary__head test-head">
      <h2 class="m-digital-binary__title a-start-font-h2">
        {{ testName }}
      </h2>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template>
      <div class="m-digital-binary__content">
        <div class="m-digital-binary__wrapper">
          <div class="m-digital-binary__row">
            <div class="m-digital-binary__text">
              {{ binary.questions[countPosition].text }}
            </div>
          </div>
          <div class="m-digital-binary__blocks">
            <div class="m-digital-binary__blocks-wrapper top">
              <h6 class="m-digital-binary__blocks-title">
                {{ binary.questions[countPosition].text }}
              </h6>
              <p class="m-digital-binary__blocks-subtitle">{{ binary.questions[countPosition].description }}</p>
            </div>
            <div class="m-digital-binary__blocks-wrapper">
              <div class="m-digital-binary__blocks-variants">
                <div
                  class="m-digital-binary__blocks-variant"
                  :class="{ active: selectedPairSymbol === variant.order }"
                  v-for="variant in binary.questions[countPosition].answers"
                  :key="variant.id"
                  @click="selectPairAnswer(variant)"
                >
                  <span class="m-digital-binary__span" v-html="variant.value"></span>
                </div>
              </div>
            </div>
          </div>
          <div class="m-digital-binary__bottom">
            <AButton
              class="m-digital-binary__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedPairSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedPairSymbol, binary.questions[countPosition].id)"
            />
            <span class="m-digital-binary__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ binary.questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import './m_digital-binary.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MDigitalBinary',

  components: {
    AButton,
  },

  props: {
    binary: {
      type: Object,
      default: () => {},
    },
  },

  data: () => ({
    startAnalogies: false,
    selectedPairSymbol: null,
    results: [],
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
      this.$emit('binaryProgress', this.progress);
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedPairSymbol = variant.order;
    },
    onNextClickHandler(selectedPairSymbol, questionId) {
      if (this.countPosition < this.binary.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        const { id } = this.binary.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedPairSymbol,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPairSymbol = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        const { id } = this.binary.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedPairSymbol,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPairSymbol = null;
        this.countPosition = 0;
        this.$emit('endDigitalBinary', this.results);
      }
    },
    abortTest() {
      this.$emit('abortTest');
    },
  },

  mounted() {
    this.count = this.binary.questions.length;
  },
};
</script>
