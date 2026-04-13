<template>
  <section class="s-questions">
    <div class="s-questions__wrapper">
      <h2 class="s-questions__title s-title">{{ title }}</h2>
      <div class="s-questions__dropdowns">
        <div
          class="s-questions__dropdown"
          v-for="(question, id) in questionsList"
          :key="id"
          :class="{ open: question.isActive }"
        >
          <div class="s-questions__dropdown-top" @click="handleClick(id)">
            <div class="s-questions__dropdown-title a-font_xxl">{{ question.title }}</div>
            <i class="si-chevron-down"></i>
          </div>
          <div class="s-questions__dropdown-text a-font_xl">{{ question.text }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import './s_questions.scss';

export default {
  name: 's-questions',

  components: {},

  props: {
    questions: Array,
  },

  data() {
    return {
      title: 'Ответы на вопросы',
      questionsList: [],
    };
  },

  mounted() {
    this.questionsList = this.questions;
    this.handleClick(0);
  },

  methods: {
    handleClick(id) {
      this.questionsList.forEach((item, i) => {
        const elem = item;
        if (i !== id) {
          elem.isActive = false;
        }
      });
      this.questionsList[id].isActive = !this.questionsList[id].isActive;
    },
  },
};
</script>
