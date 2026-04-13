<template>
  <div class="m-emotional-statements">
    <div class="m-emotional-statements__head test-head">
      <h2 class="m-emotional-statements__title a-start-font-h2">Уровень 2</h2>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <div class="m-emotional-statements__content">
      <div class="m-emotional-statements__wrapper">
        <div class="m-emotional-statements__blocks">
          <div class="m-emotional-statements__blocks-wrapper">
            <h6 class="m-emotional-statements__blocks-title a-font_h1">
              {{ statements.questions[countPosition].text }}
            </h6>
          </div>
          <div class="m-emotional-statements__blocks-wrapper">
            <h6 class="m-emotional-statements__blocks-subtitle a-font_h6">
              {{ statements.questions[countPosition].description }}
            </h6>
            <div class="m-emotional-statements__blocks-variants">
              <div
                class="m-emotional-statements__blocks-variant"
                :class="{ active: selectedAnswer === variant.symbol }"
                v-for="variant in statements.questions[countPosition].answers"
                :key="variant.id"
                @click="selectAnswer(variant)"
              >
                <div class="m-emotional-statements__blocks-variant-symbol a-font_l-m">{{ variant.symbol }}</div>
                <span class="m-emotional-statements__blocks-variant-text">{{ variant.value }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="m-emotional-statements__bottom">
          <AButton
            class="m-emotional-statements__btn-next a-button-start-xl"
            bgColor="accent"
            :disabled="selectedAnswer === null"
            label="Далее"
            @click="onNextClickHandler(selectedAnswer, statements.questions[countPosition].id)"
          />
          <span class="m-emotional-statements__tick a-start-font-sm">
            Вопрос {{ countPosition + 1 }} из {{ statements.questions.length }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import './m_emotional_statements.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MEmotionalStatements',

  components: {
    AButton,
  },

  props: {
    statements: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  data() {
    return {
      selectedAnswer: null,
      results: [],

      count: null,
      countPosition: 0,
    };
  },

  computed: {
    progress() {
      return (this.countPosition / this.count) * 100;
    },
  },

  watch: {
    progress() {
      this.$emit('statementsProgress', this.progress);
    },
  },

  methods: {
    selectAnswer(variant) {
      this.selectedAnswer = variant.symbol;
    },
    onNextClickHandler(selectedAnswer, questionId) {
      if (this.countPosition < this.statements.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        const { id } = this.statements.questions[this.countPosition].answers.find(
          (answer) => answer.symbol === selectedAnswer,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedAnswer = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        const { id } = this.statements.questions[this.countPosition].answers.find(
          (answer) => answer.symbol === selectedAnswer,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedAnswer = null;
        this.countPosition = 0;
        this.$emit('endStatements', this.results);
      }
    },
    abortTest() {
      this.$emit('abortTest');
    },
  },

  mounted() {
    this.count = this.statements.questions.length;
  },
};
</script>
