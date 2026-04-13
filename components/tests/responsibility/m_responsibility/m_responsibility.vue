<template>
  <div class="m-responsibility">
    <div class="m-responsibility__head test-head">
      <h2 class="m-responsibility__title a-start-font-h2">
        {{ testName }}
      </h2>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <template>
      <div class="m-responsibility__content">
        <div class="m-responsibility__wrapper">
          <div class="m-responsibility__row">
            <div class="m-responsibility__text">
              {{ responsibility.questions[countPosition].text }}
            </div>
          </div>
          <div class="m-responsibility__blocks">
            <div class="m-responsibility__blocks-wrapper top">
              <h6 class="m-responsibility__blocks-title">
                {{ responsibility.questions[countPosition].text }}
              </h6>
              <p class="m-responsibility__blocks-subtitle">{{ responsibility.questions[countPosition].description }}</p>
            </div>
            <div class="m-responsibility__blocks-wrapper">
              <div class="m-responsibility__blocks-variants">
                <div
                  class="m-responsibility__blocks-variant"
                  :class="{ active: selectedRespSymbol === variant.order }"
                  v-for="variant in responsibility.questions[countPosition].answers"
                  :key="variant.id"
                  @click="selectPairAnswer(variant)"
                >
                  <div class="m-responsibility__blocks-variant-symbol select a-font_l-m">{{ variant.order }}</div>
                  <span class="m-responsibility__span" v-html="variant.value"></span>
                </div>
              </div>
            </div>
          </div>
          <div class="m-responsibility__bottom">
            <AButton
              class="m-responsibility__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedRespSymbol === null"
              label="Далее"
              @click="onNextClickHandler(selectedRespSymbol, responsibility.questions[countPosition].id)"
            />
            <span class="m-responsibility__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ responsibility.questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import './m_responsibility.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MResponsibility',

  components: {
    AButton,
  },

  props: {
    responsibility: {
      type: Object,
      default: () => {},
    },
    respData: {
      type: Array,
      default: () => [],
    },
  },

  data: () => ({
    selectedRespSymbol: null,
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
      this.$emit('respProgress', this.progress);
    },
  },

  methods: {
    selectPairAnswer(variant) {
      this.selectedRespSymbol = variant.order;
    },
    onNextClickHandler(selectedRespSymbol, questionId) {
      const { id } = this.responsibility.questions[this.countPosition].answers.find(
        (answer) => answer.order === selectedRespSymbol,
      );
      if (this.countPosition < this.responsibility.questions.length - 1) {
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
        this.$emit('endResponsibility', this.results);
      }
    },
    abortTest() {
      this.$emit('abortTest');
    },
  },

  mounted() {
    this.count = this.responsibility.questions.length;
  },
};
</script>
