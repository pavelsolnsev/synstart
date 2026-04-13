<template>
  <section
    :class="[
      's-spatial-test',
      currentComponent !== 'mSpatialTestDesc' && currentComponent !== 'results' ? 'test-bg-bottom' : '',
      currentComponent !== 'results' && currentComponent !== 'fail' ? 'test-bg-top' : '',
    ]"
  >
    <div class="noise"></div>
    <MTestInfo
      v-if="currentComponent === 'mSpatialTestDesc'"
      :info="spatial"
      @startClickHandler="startClickHandler"
      @rollBack="clickHandler"
    />
    <MSpatialFigure
      v-if="currentComponent === 'spatial'"
      :spatial="spatial.sections[0]"
      @endSpatial="endSpatial"
      @spatialProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MSpatialParts
      v-if="currentComponent === 'parts'"
      :parts="spatial.sections[1]"
      @endSpatialParts="endSpatialParts"
      @partsProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MSpatialCube
      v-if="currentComponent === 'cube'"
      :cube="spatial.sections[2]"
      @endSpatialCube="endSpatialCube"
      @cubeProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MResults
      v-if="currentComponent === 'results'"
      :results="results"
      @toTestList="toTestList"
      :testPassed="testPassed"
    />
    <MFail v-if="currentComponent === 'fail'" @returnToSequence="startClickHandler" @toTestList="toTestList" />

    <a-progressbar v-if="currentComponent !== 'mSpatialTestDesc'" :percent="progress" />
    <MPopupAbortTest
      @abortTest="toTestList"
      @closePopup="isPopupAbortTestVisible = $event"
      :popupVisible="isPopupAbortTestVisible"
    />
  </section>
</template>

<script>
import './s_spatial_test.scss';
import { AProgressbar } from '@cwespb/synergyui';
import MSpatialFigure from '~/components/tests/spatial/m_spatial_figure/m_spatial_figure';
import MSpatialParts from '~/components/tests/spatial/m_spatial_parts/m_spatial_parts';
import MSpatialCube from '~/components/tests/spatial/m_spatial_cube/m_spatial_cube';
import MResults from '~/components/_ui/m_results/m_results';
import MTestInfo from '~/components/_ui/m_test_info/m_test_info';
import MFail from '~/components/_ui/m_fail/m_fail';
import testList from '~/api/testList';
import saveTest from '~/api/saveTest';
import MPopupAbortTest from '~/components/_ui/m_popup_abort_test/m_popup_abort_test/';

export default {
  name: 'SSpatialTest',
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
    MSpatialFigure,
    MSpatialParts,
    MSpatialCube,
    MResults,
    MFail,
    MTestInfo,
    MPopupAbortTest,
  },
  data: () => ({
    currentComponent: 'mSpatialTestDesc',
    progress: 0,
    answers: [],
    results: {},
    spatial: {},
    isPopupAbortTestVisible: false,
    testPassed: false,
  }),

  methods: {
    endSpatial(answers) {
      this.answers = this.answers.concat(answers);
      this.currentComponent = 'parts';
    },
    endSpatialParts(answers) {
      this.answers = this.answers.concat(answers);
      this.currentComponent = 'cube';
    },
    async endSpatialCube(answers) {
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
      this.currentComponent = 'spatial';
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
      this.spatial = response.data;
      this.spatial.info_points = [{ text: '3 уровня' }];
      let questionsLength = 0;
      // eslint-disable-next-line max-len
      questionsLength = this.spatial.sections[0].questions.length
        + this.spatial.sections[1].questions.length
        + this.spatial.sections[2].questions.length;
      const pointQuestions = {};
      pointQuestions.text = `${questionsLength} вопросов`;
      this.spatial.info_points.push(pointQuestions);

      const testTime = this.spatial.execution_time / 60;
      const pointTime = {};
      pointTime.text = `${testTime} минут`;
      this.spatial.info_points.push(pointTime);
    }
  },
};
</script>
