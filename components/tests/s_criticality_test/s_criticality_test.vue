<template>
  <section
    :class="[
      's-criticality-test',
      currentComponent !== 'mLogicTestDesc' && currentComponent !== 'results' ? 'test-bg-bottom' : '',
      currentComponent !== 'results' && currentComponent !== 'fail' ? 'test-bg-top' : '',
    ]"
  >
    <div class="noise"></div>
    <MTestInfo
      v-if="currentComponent === 'mLogicTestDesc'"
      :info="logical"
      @startClickHandler="startClickHandler"
      @rollBack="clickHandler"
    />
    <MCriticalitySequence
      level="1"
      v-if="currentComponent === 'sequence'"
      :sequence="logical.sections[0]"
      @endSequence="endSequenceHandler"
      @sequenceProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MCriticalitySelection
      v-if="currentComponent === 'selection'"
      level="2"
      :selection="logical.sections[1]"
      @endSelection="endSelectionHandler"
      @selectionProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MResults
      v-if="currentComponent === 'results'"
      :results="results"
      @toTestList="toTestList"
      :testPassed="testPassed"
    />
    <MFail v-if="currentComponent === 'fail'" @returnToSequence="startClickHandler" @toTestList="toTestList" />

    <a-progressbar v-if="currentComponent !== 'mLogicTestDesc'" :percent="progress" />
    <MPopupAbortTest
      @abortTest="toTestList"
      @closePopup="isPopupAbortTestVisible = $event"
      :popupVisible="isPopupAbortTestVisible"
    />
  </section>
</template>

<script>
import './s_criticality_test.scss';
import { AProgressbar } from '@cwespb/synergyui';
import MCriticalitySequence from '~/components/tests/criticality/m_criticality_sequence/m_criticality_sequence';
// eslint-disable-next-line max-len
import MCriticalitySelection from '~/components/tests/criticality/m_criticality_selection/m_criticality_selection';
import MResults from '~/components/_ui/m_results/m_results';
import MFail from '~/components/_ui/m_fail/m_fail';
import MTestInfo from '~/components/_ui/m_test_info/m_test_info';
import testList from '~/api/testList';
import saveTest from '~/api/saveTest';
import MPopupAbortTest from '~/components/_ui/m_popup_abort_test/m_popup_abort_test/';

export default {
  name: 's_criticality_test',
  props: ['id', 'skills', 'testsList'],
  data() {
    return {
      currentComponent: 'mLogicTestDesc',

      progress: 0,
      MCriticalitySequenceKey: 0,

      answers: [],
      results: {},

      logical: {},
      isPopupAbortTestVisible: false,
      testPassed: false,
    };
  },
  components: {
    MCriticalitySequence,
    MCriticalitySelection,
    AProgressbar,
    MResults,
    MFail,
    MTestInfo,
    MPopupAbortTest,
  },
  methods: {
    endSequenceHandler(answers) {
      this.answers = this.answers.concat(answers);
      this.currentComponent = 'selection';
    },
    clickHandler() {
      this.$emit('clickHandler');
    },

    startClickHandler() {
      this.currentComponent = 'sequence';
    },

    toTestList(testPassed) {
      this.answers = [];
      this.$emit('toTestList', testPassed);
    },
    async endSelectionHandler(answers) {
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
      this.logical = response.data;
      this.logical.info_points = [];

      const levelsCount = {};
      levelsCount.text = `${this.logical.sections.length} уровня`;
      this.logical.info_points.push(levelsCount);

      let questionsLength = 0;
      questionsLength = this.logical.sections[0].questions.length + this.logical.sections[1].questions.length;
      const pointQuestions = {};
      pointQuestions.text = `${questionsLength} вопросов`;
      this.logical.info_points.push(pointQuestions);

      const testTime = this.logical.execution_time / 60;
      const pointTime = {};
      pointTime.text = `${testTime} минут`;
      this.logical.info_points.push(pointTime);
    }
  },
};
</script>
