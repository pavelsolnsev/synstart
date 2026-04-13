<template>
  <div class="m-team-work-statements">
    <div class="m-team-work-statements__head test-head">
      <h2 class="m-team-work-statements__title a-start-font-h2">Уровень 1</h2>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <div class="m-team-work-statements__content">
      <div class="m-team-work-statements__wrapper">
        <div class="m-team-work-statements__row">
          <div class="m-team-work-statements__text a-start-font-md-s">
            {{ statements.questions[countPosition].text }}
          </div>
        </div>
        <div class="m-team-work-statements__blocks">
          <div class="m-team-work-statements__blocks-wrapper">
            <h6 class="m-team-work-statements__blocks-title a-font_h1">
              {{ statements.questions[countPosition].text }}
            </h6>
          </div>
          <div class="m-team-work-statements__blocks-wrapper">
            <h6 class="m-team-work-statements__blocks-subtitle a-font_h6">Относится ли к тебе это утверждение?</h6>
            <div class="m-team-work-statements__blocks-variants">
              <div
                class="m-team-work-statements__blocks-variant"
                :class="{ active: selectedAnswer === variant.order }"
                v-for="variant in statements.questions[countPosition].answers"
                :key="variant.id"
                @click="selectAnswer(variant)"
              >
                <span class="a-font_h6">{{ variant.value }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="m-team-work-statements__bottom">
          <AButton
            class="m-team-work-statements__btn-next a-button-start-xl"
            bgColor="accent"
            :disabled="selectedAnswer === null"
            label="Далее"
            @click="onNextClickHandler(selectedAnswer, statements.questions[countPosition].id)"
          />
          <span class="m-team-work-statements__tick a-start-font-sm">
            Вопрос {{ countPosition + 1 }} из {{ statements.questions.length }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import './m_team_work_statements.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MTeamWorkStatements',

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
    onNextClickHandler(selectedAnswer, questionId) {
      if (this.countPosition < this.statements.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        const { id } = this.statements.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedAnswer,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedAnswer = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        const { id } = this.statements.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedAnswer,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedAnswer = null;
        this.countPosition = 0;
        this.$emit('endStatements', this.results);
      }
    },

    selectAnswer(variant) {
      this.selectedAnswer = variant.order;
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
