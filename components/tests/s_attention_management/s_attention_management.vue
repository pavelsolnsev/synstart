<template>
  <div :class="['s-attention-management', bgBottomClass, bgTopClass]">
    <div class="noise"></div>
    <MTestInfo
      v-if="currentComponent === 'desc'"
      :info="attentionManagement"
      @startClickHandler="goToPreviewClickHandler"
      @rollBack="clickHandler"
    />

    <template v-if="currentComponent === 'rotate'">
      <div class="m-attention-test-desc s-test-padding">
        <div class="m-attention-test-desc__head" @click="clickHandler">
          <AButton
            class="m-attention-test-desc__btn-back"
            size="medium"
            onlyIcon="rounded"
            iconType="si-chevron-left"
          />
          <h2 class="m-attention-test-desc__title a-start-font-h2">{{ attentionManagement.name }}</h2>
        </div>
        <picture class="m-attention-test-desc__rotate">
          <source srcset="/uploads/tests/attention/rotate-mobile.png" media="(max-width: 575px)" />
          <source srcset="/uploads/tests/attention/rotate-tablet.png" media="(max-width: 767px)" />
          <img src="/uploads/tests/attention/rotate-tablet.png" alt="" />
        </picture>
      </div>
    </template>

    <div v-if="currentComponent === 'preview'" class="m-attention-test-desc s-test-padding">
      <img class="m-attention-test-desc__preview-image" src="images/alert.svg" alt="" />
      <div class="m-attention-test-desc__preview-text a-font_h4">
        Просим тебя максимально сосредоточиться! Сейчас тебе предстоит пройти 3 уровня теста на внимательность. Уровни
        будут идти друг за другом, с паузами на короткое объяснение задачи. В&nbsp;твоём распоряжении всего
        2&nbsp;минуты 30 секунд. Итак, на старт, внимание...
      </div>
      <AButton
        class="m-attention-test-desc__btn-begin a-button-start-xl"
        size="medium"
        bgColor="accent"
        label="Марш!"
        @click="startClickHandler"
      />
    </div>

    <MAttention
      v-if="currentComponent === 'kees'"
      :section="attentionManagement.sections[0]"
      :key="key"
      @endPart="endKeesHandler"
      @abortTest="popupAbortTestShow"
    />
    <MAttention
      v-if="currentComponent === 'landolt'"
      :section="attentionManagement.sections[1]"
      :key="key"
      @endPart="endLandoltHandler"
      @abortTest="popupAbortTestShow"
    />
    <MAttention
      v-if="currentComponent === 'bourdon'"
      :section="attentionManagement.sections[2]"
      :key="key"
      :isLastLevel="true"
      @endPart="endBourdonHandler"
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
  </div>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import MResults from '~/components/_ui/m_results/m_results';
import MFail from '~/components/_ui/m_fail/m_fail';
import MTestInfo from '~/components/_ui/m_test_info/m_test_info';
import MPopupAbortTest from '~/components/_ui/m_popup_abort_test/m_popup_abort_test/';
import testList from '~/api/testList';
import './s_attention_management.scss';
import MAttention from '~/components/tests/attention/m_attention/m_attention';
import saveTest from '~/api/saveTest';
import detectMobile from '~/assets/js/detectMobile';

export default {
  name: 'SAttentionManagement',

  props: ['id', 'skills', 'testsList'],

  components: {
    AButton,
    MAttention,
    MResults,
    MFail,
    MPopupAbortTest,
    MTestInfo,
  },

  data() {
    return {
      currentComponent: 'desc',

      answers: [],
      results: {},

      attentionManagement: {},

      isPopupAbortTestVisible: false,
      key: 1,

      windowWidth: null,
      windowHeight: null,
      mobileBreakPoint: 767,
      isRotated: null,
      isMobile: null,
      testPassed: false,
    };
  },

  computed: {
    bgTopClass() {
      return this.currentComponent !== 'results'
        && this.currentComponent !== 'fail'
        && this.currentComponent !== 'kees'
        && this.currentComponent !== 'landolt'
        && this.currentComponent !== 'bourdon'
        ? 'test-bg-top'
        : '';
    },
    bgBottomClass() {
      return this.currentComponent !== 'results'
        && this.currentComponent !== 'desc'
        && this.currentComponent !== 'kees'
        && this.currentComponent !== 'landolt'
        && this.currentComponent !== 'bourdon'
        ? 'test-bg-bottom'
        : '';
    },
  },

  watch: {
    windowWidth() {
      if (this.detectMobile()) {
        this.isRotated = this.windowWidth < this.windowHeight;
      }
    },
    windowHeight() {
      if (this.detectMobile()) {
        this.isRotated = this.windowWidth < this.windowHeight;
      }
    },
  },

  methods: {
    handleResize() {
      this.windowWidth = window.innerWidth;
      this.windowHeight = window.innerHeight;
    },

    endKeesHandler(answers) {
      this.answers = this.answers.concat(answers);
      this.currentComponent = 'landolt';
      this.key += 1;
    },

    endLandoltHandler(answers) {
      this.answers = this.answers.concat(answers);
      this.currentComponent = 'bourdon';
      this.key += 1;
    },

    async endBourdonHandler(answers) {
      this.answers = this.answers.concat(answers);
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

    watchMobile() {
      this.$nextTick(() => {
        if (this.isRotated) {
          this.currentComponent = 'rotate';
        } else {
          this.currentComponent = 'preview';
        }
      });
    },

    goToPreviewClickHandler() {
      this.$watch('windowWidth', this.watchMobile);
      this.$nextTick(() => {
        if (this.detectMobile()) {
          this.currentComponent = 'rotate';
        } else {
          this.currentComponent = 'preview';
        }
      });
    },

    startClickHandler() {
      this.currentComponent = 'kees';
      this.key += 1;
    },

    toTestList(testPassed) {
      this.answers = [];
      this.$emit('toTestList', testPassed);
    },

    popupAbortTestShow() {
      this.isPopupAbortTestVisible = true;
    },
    detectMobile,
  },

  async mounted() {
    window.addEventListener('resize', () => {
      this.handleResize();
    });
    this.handleResize();

    const { level, status } = this.testsList?.find((test) => test.id === this.id);
    const { score } = this.skills.find((skill) => skill?.level?.id === level?.id);
    if (status === 'passed') {
      this.results = { level, score };
      this.currentComponent = 'results';
    } else {
      const response = await testList(this.id);
      this.attentionManagement = response.data;
      this.attentionManagement.info_points = [];

      let sectionsLength = 0;
      sectionsLength = this.attentionManagement.sections.length;
      const pointSections = {};
      pointSections.text = `${sectionsLength} уровня`;
      this.attentionManagement.info_points.push(pointSections);

      const minutes = Math.floor(this.attentionManagement.execution_time / 60);
      const seconds = this.attentionManagement.execution_time % 60;
      const pointTime = {};
      pointTime.text = `${minutes} минуты ${seconds} секунд`;
      this.attentionManagement.info_points.push(pointTime);
    }
  },
};
</script>
