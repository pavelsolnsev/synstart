<template>
  <div class="m-resp-binary">
    <div class="m-resp-binary__head test-head">
      <h2 class="m-resp-binary__title a-start-font-h2">
        {{ testName }}
      </h2>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template>
      <div class="m-resp-binary__content">
        <div class="m-resp-binary__wrapper">
          <div class="m-resp-binary__row">
            <div class="m-resp-binary__text">
              {{ binary.questions[countPosition].text }}
            </div>
          </div>
          <div class="m-resp-binary__blocks">
            <div class="m-resp-binary__blocks-wrapper top">
              <h6 class="m-resp-binary__blocks-title">
                {{ binary.questions[countPosition].text }}
              </h6>
              <p class="m-resp-binary__blocks-subtitle">{{ binary.questions[countPosition].description }}</p>
            </div>
            <div class="m-resp-binary__blocks-wrapper">
              <div class="m-resp-binary__blocks-variants">
                <div
                  class="m-resp-binary__blocks-variant"
                  :class="{ active: selectedRespSymbol === variant.order }"
                  v-for="variant in binary.questions[countPosition].answers"
                  :key="variant.id"
                  @click="selectPairAnswer(variant)"
                >
                  <div class="m-resp-binary__toggle" v-html="variant.value"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="m-resp-binary__bottom">
            <AButton
              class="m-resp-binary__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedRespSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedRespSymbol, binary.questions[countPosition].id)"
            />
            <span class="m-resp-binary__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ binary.questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import './m_responsibility-binary.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MResponsibilityBinary',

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
    selectedRespSymbol: null,
    results: [],
    testName: 'Уровень 2',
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
      this.selectedRespSymbol = variant.order;
    },
    onNextClickHandler(selectedRespSymbol, questionId) {
      const { id } = this.binary.questions[this.countPosition].answers.find(
        (answer) => answer.order === selectedRespSymbol,
      );
      if (this.countPosition < this.binary.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        question.answer = Number(id);
        this.results.push(question);
        this.selectedRespSymbol = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        question.answer = Number(id);
        this.results.push(question);
        this.selectedRespSymbol = null;
        this.countPosition = 0;
        this.$emit('endBinaryHandler', this.results);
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
