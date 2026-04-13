<template>
  <section
    :class="[
      's-communicativity-test',
      currentComponent !== 'mLogicTestDesc' && currentComponent !== 'results' ? 'test-bg-bottom' : '',
      currentComponent !== 'results' && currentComponent !== 'fail' ? 'test-bg-top' : '',
    ]"
  >
    <div class="noise"></div>
    <MTestInfo
      v-if="currentComponent === 'mLogicTestDesc'"
      :info="communicativity"
      @startClickHandler="startClickHandler"
      @rollBack="clickHandler"
    />
    <MCommunicativity
      v-if="currentComponent === 'communicativity'"
      :communicativity="communicativity"
      :comData="communicativity.sections"
      @endCommunicativity="endCommunicativity"
      @communicativityProgress="progress = $event"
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
import './s_communicativity_test.scss';
import { AProgressbar } from '@cwespb/synergyui';
// eslint-disable-next-line max-len
import MCommunicativity from '~/components/tests/communicativity/m_communicativity/m_communicativity';
import MResults from '~/components/_ui/m_results/m_results';
import MFail from '~/components/_ui/m_fail/m_fail';
import MTestInfo from '~/components/_ui/m_test_info/m_test_info';
import testList from '~/api/testList';
import saveTest from '~/api/saveTest';
import MPopupAbortTest from '~/components/_ui/m_popup_abort_test/m_popup_abort_test/';

export default {
  name: 'SCommunicativityTest',
  props: {
    cardsList: {
      type: Array,
      default: () => [],
    },
    id: {
      type: Number,
    },
    skills: {
      type: Array,
      default: () => [],
    },
    testsList: {
      type: Array,
      default: () => [],
    },
  },
  components: {
    AProgressbar,
    MCommunicativity,
    MResults,
    MFail,
    MTestInfo,
    MPopupAbortTest,
  },
  data: () => ({
    currentComponent: 'mLogicTestDesc',
    progress: 0,
    answers: [],
    results: {},
    communicativity: {},
    isPopupAbortTestVisible: false,
    testPassed: false,
  }),

  methods: {
    async endCommunicativity(answers) {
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
      this.currentComponent = 'communicativity';
    },

    toTestList(testPassed) {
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
      this.communicativity = response.data;
      this.communicativity.info_points = [{ text: '1 уровень' }];

      let questionsLength = 0;
      questionsLength = this.communicativity.sections[0].questions.length;
      const pointQuestions = {};
      pointQuestions.text = `${questionsLength} вопросов`;
      this.communicativity.info_points.push(pointQuestions);

      const testTime = this.communicativity.execution_time / 60;
      const pointTime = {};
      pointTime.text = `${testTime} минут`;
      this.communicativity.info_points.push(pointTime);
    }
  },
};
</script>
