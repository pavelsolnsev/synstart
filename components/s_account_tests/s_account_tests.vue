<template>
  <section class="s-account-tests" ref="tests">
    <component
      :is="componentName"
      v-bind="testProps"
      :pointsStep="pointsStep"
      @clickHandler="changeComponent"
      @toTestList="toTestList"
      @clickHandlerPoint="changeOption"
    ></component>
    <MPopupUserProfessions
      :popupVisible="popupVisible"
      :professions="professions.slice(0, 3)"
      @closePopup="
        popupVisible = false;
        testPassed = false;
      "
    />
  </section>
</template>

<script>
import MBannerStart from '~/components/_ui/m_banner_start/m_banner_start';
import MQuiz from '~/components/_ui/m_quiz/m_quiz';
import SLogicTest from '~/components/tests/s_logic_test/s_logic_test';
import SCriticalityTest from '~/components/tests/s_criticality_test/s_criticality_test';
import SEmotionalTest from '~/components/tests/s_emotional_test/s_emotional_test';
import SСommunicativityTest from '~/components/tests/s_communicativity_test/s_communicativity_test';
import STeamWorkTest from '~/components/tests/s_team_work_test/s_team_work_test';
import SAttentionManagement from '~/components/tests/s_attention_management/s_attention_management';
import SResponsibilityTest from '~/components/tests/s_responsibility_test/s_responsibility_test';
import SDigitalTest from '~/components/tests/s_digital_test/s_digital_test';
import SSpatialTest from '~/components/tests/s_spatial_test/s_spatial_test';
import SStressResisttest from '~/components/tests/s_stress_resist_test/s_stress_resist_test';
import SСreativityTest from '~/components/tests/s_creativity_test/s_creativity_test';
import SAccountTestsList from '~/components/s_account_tests_list/s_account_tests_list';
import MPopupUserProfessions from '@/components/_ui/m_popup_user_professions/m_popup_user_professions';
import './s_account_tests.scss';
import testList from '~/api/testList';

export default {
  name: 's-account-tests',
  components: {
    MQuiz,
    MBannerStart,
    SLogicTest,
    SCriticalityTest,
    SEmotionalTest,
    SСommunicativityTest,
    SResponsibilityTest,
    SDigitalTest,
    SСreativityTest,
    SSpatialTest,
    STeamWorkTest,
    SAttentionManagement,
    SAccountTestsList,
    SStressResisttest,
    MPopupUserProfessions,
  },
  data() {
    return {
      componentName: 'SAccountTestsList',
      popupVisible: false,
      testPassed: false,
      testsResultProps: {
        btnLabel: 'Назад к тестам',
        btnTarget: 'SAccountTestsList',
      },
      testProps: {
        id: null,
        skills: this.skills,
        testsList: [],
        test: [],
      },
      pointsStep: [
        {
          id: 1,
          title: 'Этап 1:',
          description: 'Определяем стиль мышления',
          time: 46,
          compleated: false,
          active: true,
        },
        {
          id: 2,
          title: 'Этап 2:',
          description: 'Выявляем уровень гибкости и адаптивности',
          time: 38,
          compleated: false,
          active: false,
        },
        {
          id: 3,
          title: 'Этап 3:',
          description: 'Исследуем гибкие навыки',
          time: 12.5,
          compleated: false,
          active: false,
        },
      ],
      testListItems: [],
      chunkSize: 4,
      components: {
        1: 'SLogicTest',
        2: 'SCriticalityTest',
        3: 'SEmotionalTest',
        4: 'SСommunicativityTest',
        5: 'SResponsibilityTest',
        6: 'SSpatialTest',
        7: 'STeamWorkTest',
        8: 'SStressResisttest',
        9: 'SDigitalTest',
        10: 'SAttentionManagement',
        11: 'SСreativityTest',
      },
    };
  },
  props: {
    skills: {
      type: Array,
      default: () => [],
    },
    professions: {
      type: Array,
      default: () => [],
    },
  },
  methods: {
    changeOption(pointId) {
      const response = this.testListItems;
      const slicedChunks = this.sliceIntoChunks(response, this.chunkSize);
      const chunks = slicedChunks.reduce((p, c, i) => Object.assign(p, { [i + 1]: c }), {});
      chunks[pointId].forEach((item) => {
        this.$set(item, 'visible', !item.visible);
      });
      if (pointId) {
        this.testProps.testsList = slicedChunks.flat();
      } else {
        this.testProps.testsList.forEach((item) => {
          this.$set(item, 'visible', true);
        });
      }
    },
    changeComponent(testId) {
      this.testProps.id = testId;
      this.testProps.test = this.testProps.testsList.find(({ id }) => id === testId);
      if (testId) {
        this.componentName = this.components[testId];
      } else {
        this.componentName = 'SAccountTestsList';
        this.updateTestList();
      }
      this.goToSectionTop();
    },
    goToSectionTop() {
      const scrollY = this.$refs.tests.offsetTop;
      const headerHeight = document.querySelector('.s-header').offsetHeight;
      window.scrollTo({ top: scrollY - headerHeight });
    },
    async updateTestList() {
      const response = await testList();
      this.testListItems = response.data.map((item) => {
        this.$set(item, 'visible', false);
        return item;
      });
      this.checkOptionStep(this.testListItems);
    },
    sliceIntoChunks(arr, chunkSize) {
      const res = [];
      for (let i = 0; i < arr.length; i += chunkSize) {
        const chunk = arr.slice(i, i + chunkSize);
        res.push(chunk);
      }
      return res;
    },
    checkChunk(chunk) {
      return chunk.every((item) => item.status === 'passed');
    },
    checkOptionStep(items) {
      const [firstChunk, secondChunk, thirdChunk] = this.sliceIntoChunks(items, this.chunkSize);
      const [firstPart, secondPart, thirdPart] = this.pointsStep;
      if (this.checkChunk(firstChunk)) {
        firstPart.compleated = true;
        secondPart.active = true;
      }
      if (this.checkChunk(secondChunk) && this.checkChunk(firstChunk)) {
        secondPart.compleated = true;
        thirdPart.active = true;
      }
      if (this.checkChunk(thirdChunk) && this.checkChunk(secondChunk)) {
        thirdPart.compleated = true;
        thirdPart.active = true;
      }
    },
    async toTestList(testPassed) {
      if (testPassed) {
        this.testPassed = true;
        this.$emit('updateProfessions');
      }
      this.$emit('updateSkillsList');
      await this.updateTestList();
      this.componentName = 'SAccountTestsList';
    },
  },
  watch: {
    skills() {
      this.testProps.skills = this.skills;
    },
    professions() {
      if (this.testPassed) {
        this.popupVisible = true;
      }
    },
    popupVisible() {
      const htmlWrapper = document.querySelector('html');
      htmlWrapper.style.overflowY = this.popupVisible ? 'hidden' : 'visible';
    },
  },
  async mounted() {
    await this.updateTestList();
  },
};
</script>
