<template>
  <section class="s-account-tests-list noise">
    <div class="s-account-tests-list__box">
      <div id="s-account-tests-list__row" class="s-account-tests-list__row">
        <h3 class="s-account-tests-list__title" v-html="`${userName}, привет!`"></h3>
        <AStartNote
          v-if="noteData && noteData.show"
          :class="['s-account-tests-list__note', { active: noteData.animate }]"
          text="Проходи тесты, и мы подберем для тебя самые подходящие профессии"
          @closeNote="closeNote"
        />
      </div>
      <div class="s-account-tests-list__subtitle" v-html="subtitle"></div>
      <div class="s-account-tests-list__map">
        <template v-for="item in pointsStep">
          <AAcountTestListPoint
            :key="item.id"
            :pointId="item.id"
            :title="item.title"
            :description="item.description"
            :time="item.time"
            :active="item.active"
            :compleated="item.compleated"
            @onPointClickHandler="onPointClickHandler"
          />
        </template>
      </div>
      <div class="s-account-tests-list__cards">
        <template v-for="test in tests">
          <!-- {{test}} -->
          <ATestCard
            :key="test.id"
            :title="test.name"
            :type="test.status"
            :hoverText="test.hoverText"
            :duration="test.execution_time"
            :testId="test.id"
            :visible="test.visible"
            @testCardClickHandler="testCardClickHandler"
          />
        </template>
      </div>
    </div>
  </section>
</template>

<script>
import ATestCard from '~/components/_ui/a_test_card/a_test_card';
import AStartNote from '~/components/_ui/a_start_note/a_start_note';
import AAcountTestListPoint from '~/components/s_account_tests_list_point/s_account_tests_list_point';

import './s_account_tests_list.scss';

export default {
  name: 's-account-tests-list',
  components: {
    ATestCard,
    AStartNote,
    AAcountTestListPoint,
  },
  data: () => ({
    subtitle: 'Самое время продолжить проходить тесты и становиться осознаннее',
    tests: [],
    items: [],
    noteData: null,
  }),
  props: {
    testsList: {
      type: Array,
      default: () => [],
    },
    pointsStep: {
      type: Array,
      default: () => [],
    },
  },
  methods: {
    testCardClickHandler(testId) {
      this.$emit('clickHandler', testId);
    },
    onPointClickHandler(pointId) {
      this.$emit('clickHandlerPoint', pointId);
    },
    updateTests() {
      this.tests = this.testsList;
      this.tests = this.tests.concat(this.items);
      this.tests = this.tests.map((test) => {
        const t = { ...test };
        if (test.execution_time) {
          t.execution_time = `${test.execution_time / 60} минут`;
        } else {
          t.execution_time = 'Неограниченно';
        }
        return t;
      });
    },
    noteElemObserve([{ isIntersecting }]) {
      this.noteData.animate = isIntersecting;
    },
    setObserve() {
      const target = document.querySelector('#s-account-tests-list__row');
      const observer = new IntersectionObserver(this.noteElemObserve);
      observer.observe(target);
    },
    closeNote() {
      this.noteData.show = false;
      localStorage.setItem('account-tests-list-note', JSON.stringify(this.noteData));
    },
  },
  computed: {
    userName() {
      return this.$store?.getters['auth/user']?.name;
    },
  },
  watch: {
    testsList() {
      this.updateTests();
    },
  },
  mounted() {
    const noteDataFromStorage = JSON.parse(localStorage.getItem('account-tests-list-note'));
    this.noteData = noteDataFromStorage || { animate: false, show: true };
    this.setObserve();
  },
};
</script>
