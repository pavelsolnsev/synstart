<template>
  <section
    :class="[
      's-creativity-test',
      currentComponent !== 'mDigitalTestDesc' && currentComponent !== 'results' ? 'test-bg-bottom' : '',
      currentComponent !== 'results' && currentComponent !== 'fail' ? 'test-bg-top' : '',
    ]"
  >
    <div class="noise"></div>
    <MTestInfo
      v-if="currentComponent === 'mDigitalTestDesc'"
      :info="creativity"
      @startClickHandler="startClickHandler"
      @rollBack="clickHandler"
    />
    <MCreativityBinary
      v-if="currentComponent === 'binary'"
      :binary="creativity.sections[0]"
      @endDigitalBinary="endDigitalBinary"
      @binaryProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MCreativity
      v-if="currentComponent === 'creativity'"
      :creativity="creativity.sections[1]"
      @endDigitalHandler="endDigitalHandler"
      @digitalProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MResults
      v-if="currentComponent === 'results'"
      :results="results"
      @toTestList="toTestList"
      :testPassed="testPassed"
    />
    <MFail v-if="currentComponent === 'fail'" @returnToSequence="startClickHandler" @toTestList="toTestList" />

    <a-progressbar v-if="currentComponent !== 'mDigitalTestDesc'" :percent="progress" />
    <MPopupAbortTest
      @abortTest="toTestList"
      @closePopup="isPopupAbortTestVisible = $event"
      :popupVisible="isPopupAbortTestVisible"
    />
  </section>
</template>

<script>
import { AProgressbar } from '@cwespb/synergyui';
import MCreativity from '~/components/tests/creativity/m_creativity/m_creativity';
import MCreativityBinary from '~/components/tests/creativity/m_creativity-binary/m_creativity-binary';
import MResults from '~/components/_ui/m_results/m_results';
import MFail from '~/components/_ui/m_fail/m_fail';
import MTestInfo from '~/components/_ui/m_test_info/m_test_info';
import testList from '~/api/testList';
import saveTest from '~/api/saveTest';
import MPopupAbortTest from '~/components/_ui/m_popup_abort_test/m_popup_abort_test/';
import './s_creativity_test.scss';

export default {
  name: 'SСreativityTest',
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
    MCreativity,
    MCreativityBinary,
    MResults,
    MFail,
    MTestInfo,
    MPopupAbortTest,
  },
  data: () => ({
    currentComponent: 'mDigitalTestDesc',
    progress: 0,
    answers: [],
    results: {},
    creativity: {},
    isPopupAbortTestVisible: false,
    testPassed: false,
  }),

  methods: {
    endDigitalBinary(answers) {
      this.answers = this.answers.concat(answers);
      this.currentComponent = 'creativity';
    },
    async endDigitalHandler(answers) {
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
      this.currentComponent = 'binary';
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
      this.creativity = response.data;
      this.creativity.info_points = [{ text: '2 уровня' }];
      let questionsLength = 0;
      questionsLength = this.creativity.sections[0].questions.length + this.creativity.sections[1].questions.length;
      const pointQuestions = {};
      pointQuestions.text = `${questionsLength} вопросов`;
      this.creativity.info_points.push(pointQuestions);
    }
  },
};
</script>
