<template>
  <section
    :class="[
      's_responsibility-test',
      currentComponent !== 'mResponsibilityTestDesc' && currentComponent !== 'results' ? 'test-bg-bottom' : '',
      currentComponent !== 'results' && currentComponent !== 'fail' ? 'test-bg-top' : '',
    ]"
  >
    <div class="noise"></div>
    <MTestInfo
      v-if="currentComponent === 'mResponsibilityTestDesc'"
      :info="responsibility"
      @startClickHandler="startClickHandler"
      @rollBack="clickHandler"
    />
    <MResponsibility
      v-if="currentComponent === 'responsibility'"
      :responsibility="responsibility.sections[0]"
      @endResponsibility="endResponsibility"
      @respProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MResponsibilityBinary
      v-if="currentComponent === 'binary'"
      :binary="responsibility.sections[1]"
      @endBinaryHandler="endBinaryHandler"
      @binaryProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MResults
      v-if="currentComponent === 'results'"
      :results="results"
      @toTestList="toTestList"
      :testPassed="testPassed"
    />
    <MFail v-if="currentComponent === 'fail'" @returnToSequence="startClickHandler" @toTestList="toTestList" />

    <a-progressbar v-if="currentComponent !== 'mResponsibilityTestDesc'" :percent="progress" />
    <MPopupAbortTest
      @abortTest="toTestList"
      @closePopup="isPopupAbortTestVisible = $event"
      :popupVisible="isPopupAbortTestVisible"
    />
  </section>
</template>

<script>
import './s_responsibility_test.scss';
import { AProgressbar } from '@cwespb/synergyui';
import MResponsibility from '~/components/tests/responsibility/m_responsibility/m_responsibility';
import MResponsibilityBinary from '~/components/tests/responsibility/m_responsibility-binary/m_responsibility-binary';
import MResults from '~/components/_ui/m_results/m_results';
import MFail from '~/components/_ui/m_fail/m_fail';
import MTestInfo from '~/components/_ui/m_test_info/m_test_info';
import testList from '~/api/testList';
import saveTest from '~/api/saveTest';
import MPopupAbortTest from '~/components/_ui/m_popup_abort_test/m_popup_abort_test/';

export default {
  name: 'SResponsibilityTest',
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
    MResponsibility,
    MResponsibilityBinary,
    MResults,
    MFail,
    MTestInfo,
    MPopupAbortTest,
  },
  data: () => ({
    currentComponent: 'mResponsibilityTestDesc',
    progress: 0,
    answers: [],
    results: {},
    responsibility: {},
    isPopupAbortTestVisible: false,
    testPassed: false,
  }),

  methods: {
    endResponsibility(answers) {
      this.answers = this.answers.concat(answers);
      this.currentComponent = 'binary';
    },
    async endBinaryHandler(answers) {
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
      this.currentComponent = 'responsibility';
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
      this.responsibility = response.data;
      this.responsibility.info_points = [{ text: '2 уровня' }];

      let questionsLength = 0;
      // eslint-disable-next-line max-len
      questionsLength = this.responsibility.sections[0].questions.length + this.responsibility.sections[1].questions.length;
      const pointQuestions = {};
      pointQuestions.text = `${questionsLength} вопросов`;
      this.responsibility.info_points.push(pointQuestions);
    }
  },
};
</script>
