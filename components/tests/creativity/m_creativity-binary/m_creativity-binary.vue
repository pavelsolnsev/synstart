<template>
  <div class="m-creativity-binary">
    <div class="m-creativity-binary__head test-head test-head">
      <h2 class="m-creativity-binary__title a-start-font-h2">
        {{ testName }}
      </h2>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template>
      <div class="m-creativity-binary__content">
        <div class="m-creativity-binary__wrapper">
          <div class="m-creativity-binary__row">
            <div class="m-creativity-binary__text">
              {{ binary.questions[countPosition].text }}
            </div>
          </div>
          <div class="m-creativity-binary__blocks">
            <div class="m-creativity-binary__blocks-wrapper top">
              <h6 class="m-creativity-binary__blocks-title">
                {{ binary.questions[countPosition].text }}
              </h6>
              <p class="m-creativity-binary__blocks-subtitle">{{ binary.questions[countPosition].description }}</p>
            </div>
            <div class="m-creativity-binary__blocks-wrapper">
              <div class="m-creativity-binary__blocks-variants">
                <div
                  class="m-creativity-binary__blocks-variant"
                  :class="{ active: selectedPairSymbol === variant.order }"
                  v-for="variant in binary.questions[countPosition].answers"
                  :key="variant.id"
                  @click="selectPairAnswer(variant)"
                >
                  <span class="m-creativity-binary__span" v-html="variant.value"></span>
                </div>
              </div>
            </div>
          </div>
          <div class="m-creativity-binary__bottom">
            <AButton
              class="m-creativity-binary__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedPairSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedPairSymbol, binary.questions[countPosition].id)"
            />
            <span class="m-creativity-binary__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ binary.questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import './m_creativity-binary.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MCreativityBinary',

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
