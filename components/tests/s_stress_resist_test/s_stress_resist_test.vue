<template>
  <section :class="classes">
    <div class="noise"></div>
    <MTestInfo
      v-if="currentComponent === 'mStressResistTestDesc'"
      :info="logical"
      @startClickHandler="startClickHandler"
      @rollBack="clickHandler"
    />
    <MStressResistBinary
      v-if="currentComponent === 'binary'"
      level="1"
      :binary="logical.sections[0]"
      @endBinary="endBinaryHandler"
      @binaryProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MStressResistTime
      v-if="currentComponent === 'time'"
      :resistTime="logical.sections[1]"
      @endTestTime="endTestTime"
      @abortTest="popupAbortTestShow"
    />
    <MResults
      v-if="currentComponent === 'results'"
      :results="results"
      @toTestList="toTestList"
      :testPassed="testPassed"
    />
    <MFail v-if="currentComponent === 'fail'" @returnToSequence="startClickHandler" @toTestList="toTestList" />

    <a-progressbar v-if="currentComponent !== 'mStressResistTestDesc'" :percent="progress" />
    <MPopupAbortTest
      @abortTest="toTestList"
      @closePopup="isPopupAbortTestVisible = $event"
      :popupVisible="isPopupAbortTestVisible"
    />
  </section>
</template>

<script>
import './s_stress_resist_test.scss';
import { AProgressbar } from '@cwespb/synergyui';
import MStressResistBinary from '~/components/tests/stress_resist/m_stress_resist_binary/m_stress_resist_binary';
import MStressResistTime from '~/components/tests/stress_resist/m_stress_resist_time/m_stress_resist_time';
// eslint-disable-next-line max-len
import MResults from '~/components/_ui/m_results/m_results';
import MFail from '~/components/_ui/m_fail/m_fail';
import MTestInfo from '~/components/_ui/m_test_info/m_test_info';
import testList from '~/api/testList';
import saveTest from '~/api/saveTest';
import MPopupAbortTest from '~/components/_ui/m_popup_abort_test/m_popup_abort_test/';

export default {
  name: 's-stress-resist',
  props: ['id', 'skills', 'testsList'],
  data() {
    return {
      currentComponent: 'mStressResistTestDesc',

      progress: 0,

      answers: [],
      results: {},

      logical: {},
      isPopupAbortTestVisible: false,
      testPassed: false,
    };
  },
  components: {
    MStressResistBinary,
    MStressResistTime,
    AProgressbar,
    MResults,
    MFail,
    MTestInfo,
    MPopupAbortTest,
  },
  methods: {
    clickHandler() {
      this.$emit('clickHandler');
    },

    startClickHandler() {
      this.currentComponent = 'binary';
    },

    toTestList(testPassed) {
      this.answers = [];
      this.$emit('toTestList', testPassed);
    },
    endBinaryHandler(answers) {
      this.answers = this.answers.concat(answers);
      this.progress = 0;
      this.currentComponent = 'time';
    },
    async endTestTime(answer) {
      this.answers = this.answers.concat(answer);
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
  computed: {
    classes() {
      return {
        's-stress-resist-test': true,
        'test-bg-bottom':
          this.currentComponent !== 'mStressResistTestDesc'
          && this.currentComponent !== 'results'
          && this.currentComponent !== 'time',
        'test-bg-top':
          this.currentComponent !== 'results' && this.currentComponent !== 'fail' && this.currentComponent !== 'time',
      };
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
      questionsLength = this.logical.sections[0].questions.length;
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
