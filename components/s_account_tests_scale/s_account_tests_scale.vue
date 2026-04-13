<template>
  <section class="s-account-tests-scale">
    <div id="s-account-tests-scale__header" class="s-account-tests-scale__header">
      <h2 class="s-account-tests-scale__title">{{ title }}</h2>
      <AStartNote
        v-if="noteData && noteData.show"
        :class="['s-account-tests-scale__note', { active: noteData.animate }]"
        text="Эти шкалы помогут определить твои сильные стороны"
        @closeNote="closeNote"
      />
      <!-- <a-button
        class="s-account-tests-scale__btn"
        size="small"
        bgColor="none"
        label="Тесты"
        iconType="si-chevron-right"
        iconPosition="right"
        @click="onTestListBtnClick('SAccountTestsList')"
      /> -->
    </div>
    <ul class="s-account-tests-scale__scale-list" v-if="skills">
      <li class="s-account-tests-scale__scale-item" v-for="skill in skills" :key="skill.id">
        <div class="s-account-tests-scale__scale-wrapper">
          <div class="s-account-tests-scale__scale-label">{{ skill.name }}</div>
          <AProgressbar class="s-account-tests-scale__scale-bar" :percent="Number(skill.score)" />
        </div>
        <div class="s-account-tests-scale__scale-num">{{ Number(skill.score) }}</div>
      </li>
    </ul>
    <!-- <a-button
      class="s-account-tests-scale__btn s-account-tests-scale__btn--width"
      size="large"
      bgColor="custom"
      label="Следующий тест"
      @click="onNextTestBtnClick('SAccountTestsList')"
    /> -->
  </section>
</template>

<script>
import { AProgressbar } from '@cwespb/synergyui';
import AStartNote from '~/components/_ui/a_start_note/a_start_note';
import './s_account_tests_scale.scss';

export default {
  name: 's_account_tests_scale',
  components: {
    /* AButton, */
    AProgressbar,
    AStartNote,
  },
  props: {
    skills: {
      type: Array,
      default: () => [],
    },
  },
  data: () => ({
    title: 'Гибкие навыки',
    noteData: null,
  }),
  methods: {
    onTestListBtnClick(key) {
      this.$emit('bannerBtnClick', key);
    },
    onNextTestBtnClick(key) {
      this.$emit('bannerBtnClick', key);
    },
    noteElemObserve([{ isIntersecting }]) {
      if (isIntersecting) {
        this.noteData.animate = true;
        localStorage.setItem('s-account-tests-scale-note', JSON.stringify(this.noteData));
      }
    },
    setObserve() {
      const target = document.querySelector('#s-account-tests-scale__header');
      const observer = new IntersectionObserver(this.noteElemObserve);
      observer.observe(target);
    },
    closeNote() {
      this.noteData.show = false;
      localStorage.setItem('s-account-tests-scale-note', JSON.stringify(this.noteData));
    },
  },
  mounted() {
    const noteDataFromStorage = JSON.parse(localStorage.getItem('s-account-tests-scale-note'));
    this.noteData = noteDataFromStorage || { animate: false, show: true };
    this.setObserve();
  },
};
</script>
