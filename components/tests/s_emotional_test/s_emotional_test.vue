<template>
  <section
    :class="[
      's-emotional-test',
      currentComponent !== 'desc' && currentComponent !== 'results' ? 'test-bg-bottom' : '',
      currentComponent !== 'results' && currentComponent !== 'fail' ? 'test-bg-top' : '',
    ]"
  >
    <div class="noise"></div>
    <MTestInfo
      v-if="currentComponent === 'desc'"
      :info="emotional"
      @startClickHandler="startClickHandler"
      @rollBack="clickHandler"
    />
    <MEmotionalPictures
      v-if="currentComponent === 'pictures'"
      :pictures="emotional.sections[0]"
      @endPictures="endPicturesHandler"
      @picturesProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MEmotionalStatements
      v-if="currentComponent === 'statements'"
      :statements="emotional.sections[1]"
      @endStatements="endStatementsHandler"
      @statementsProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />

    <MResults
      v-if="currentComponent === 'results'"
      :results="results"
      @toTestList="toTestList"
      :testPassed="testPassed"
    />
    <MFail v-if="currentComponent === 'fail'" @returnToSequence="startClickHandler" @toTestList="toTestList" />

    <MPopupAbortTest
      @abortTest="toTestList"
      @closePopup="isPopupAbortTestVisible = $event"
      :popupVisible="isPopupAbortTestVisible"
    />

    <a-progressbar v-if="currentComponent !== 'desc'" :percent="progress" />
  </section>
</template>

<script>
import './s_emotional_test.scss';
import { AProgressbar } from '@cwespb/synergyui';
import MResults from '~/components/_ui/m_results/m_results';
import MFail from '~/components/_ui/m_fail/m_fail';
import MTestInfo from '~/components/_ui/m_test_info/m_test_info';
import MEmotionalPictures from '~/components/tests/emotional/m_emotional_pictures/m_emotional_pictures';
import MEmotionalStatements from '~/components/tests/emotional/m_emotional_statements/m_emotional_statements';
import testList from '~/api/testList';
import saveTest from '~/api/saveTest';
import MPopupAbortTest from '~/components/_ui/m_popup_abort_test/m_popup_abort_test/';

export default {
  name: 's-emotional-test',

  components: {
    AProgressbar,
    MEmotionalPictures,
    MEmotionalStatements,
    MResults,
    MFail,
    MTestInfo,
    MPopupAbortTest,
  },

  props: ['id', 'skills', 'testsList'],

  data() {
    return {
      currentComponent: 'desc',

      progress: 0,

      answers: [],
      results: {},

      emotional: {},
      isPopupAbortTestVisible: false,
      testPassed: false,
    };
  },

  methods: {
    endPicturesHandler(answers) {
      this.answers = this.answers.concat(answers);
      this.currentComponent = 'statements';
    },

    async endStatementsHandler(answers) {
      this.answers = this.answers.concat(answers);
      this.progress = 0;
      if (this.answers.length) {
        const response = await saveTest(this.id, this.answers);
        this.results = response.data;
        this.currentComponent = 'results';
        this.testPassed = true;
      } else {
        this.currentComponent = 'fail';
      }
    },

    clickHandler() {
      this.$emit('clickHandler');
    },

    startClickHandler() {
      this.currentComponent = 'pictures';
    },

    toTestList(testPassed) {
      this.answers = [];
      this.$emit('toTestList', testPassed);
    },

    popupAbortTestShow() {
      this.isPopupAbortTestVisible = true;
    },
  },

  async mounted() {
    const { level, status } = this.testsList?.find((test) => test.id === this.id);
    const { score } = this.skills.find((skill) => skill?.level?.id === level?.id);
    if (status === 'passed') {
      this.results = { level, score };
      this.currentComponent = 'results';
    } else {
      const response = await testList(this.id);
      this.emotional = response.data;
      this.emotional.info_points = [];

      let sectionsLength = 0;
      sectionsLength = this.emotional.sections.length;
      const pointSections = {};
      pointSections.text = `${sectionsLength} уровня`;
      this.emotional.info_points.push(pointSections);

      let questionsLength = 0;
      questionsLength = this.emotional.sections[0].questions.length + this.emotional.sections[1].questions.length;
      const pointQuestions = {};
      pointQuestions.text = `${questionsLength} вопросов`;
      this.emotional.info_points.push(pointQuestions);
    }
  },
};
</script>
