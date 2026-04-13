<template>
  <section
    :class="[
      's-team-work-test',
      currentComponent !== 'desc' && currentComponent !== 'results' ? 'test-bg-bottom' : '',
      currentComponent !== 'results' && currentComponent !== 'fail' ? 'test-bg-top' : '',
    ]"
  >
    <div class="noise"></div>
    <MTestInfo
      v-if="currentComponent === 'desc'"
      :info="teamWork"
      @startClickHandler="startClickHandler"
      @rollBack="clickHandler"
    />

    <MTeamWorkStatements
      v-if="currentComponent === 'statements'"
      :statements="teamWork.sections[0]"
      @endStatements="endStatementsHandler"
      @statementsProgress="progress = $event"
      @abortTest="popupAbortTestShow"
    />
    <MTeamWorkPictures
      v-if="currentComponent === 'pictures'"
      :pictures="teamWork.sections[1]"
      @endPictures="endPicturesHandler"
      @picturesProgress="progress = $event"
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
import './s_team_work_test.scss';
import { AProgressbar } from '@cwespb/synergyui';
import MResults from '~/components/_ui/m_results/m_results';
import MFail from '~/components/_ui/m_fail/m_fail';
import MTestInfo from '~/components/_ui/m_test_info/m_test_info';
import MPopupAbortTest from '~/components/_ui/m_popup_abort_test/m_popup_abort_test/';
import testList from '~/api/testList';
import MTeamWorkPictures from '~/components/tests/team_work/m_team_work_pictures/m_team_work_pictures';
import MTeamWorkStatements from '~/components/tests/team_work/m_team_work_statements/m_team_work_statements';
import saveTest from '~/api/saveTest';

export default {
  name: 'STeamWorkTest',

  props: ['id', 'skills', 'testsList'],

  components: {
    MTeamWorkStatements,
    MTeamWorkPictures,
    AProgressbar,
    MResults,
    MFail,
    MTestInfo,
    MPopupAbortTest,
  },

  data() {
    return {
      currentComponent: 'desc',

      progress: 0,

      answers: [],
      results: {},

      teamWork: {},
      isPopupAbortTestVisible: false,
      testPassed: false,
    };
  },

  methods: {
    endStatementsHandler(answers) {
      this.answers = this.answers.concat(answers);
      this.currentComponent = 'pictures';
    },

    async endPicturesHandler(answers) {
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
      this.currentComponent = 'statements';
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
    this.$nextTick(async () => {
      const { level, status } = this.testsList?.find((test) => test.id === this.id);
      const { score } = this.skills.find((skill) => skill?.level?.id === level?.id);
      if (status === 'passed') {
        this.results = { level, score };
        this.currentComponent = 'results';
      } else {
        const response = await testList(this.id);
        this.teamWork = response.data;
        this.teamWork.info_points = [];
        let sectionsLength = 0;
        sectionsLength = this.teamWork.sections.length;
        const pointSections = {};
        pointSections.text = `${sectionsLength} уровня`;
        this.teamWork.info_points.push(pointSections);

        let questionsLength = 0;
        questionsLength = this.teamWork.sections[0].questions.length + this.teamWork.sections[1].questions.length;
        const pointQuestions = {};
        pointQuestions.text = `${questionsLength} вопроса`;
        this.teamWork.info_points.push(pointQuestions);

        const testTime = this.teamWork.execution_time / 60;
        const pointTime = {};
        pointTime.text = `${testTime} минут`;
        this.teamWork.info_points.push(pointTime);
      }
    });
  },
};
</script>
