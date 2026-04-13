<template>
  <section class="s-main-banner-quiz">
    <MBannerStart
      v-if="banerFlag == 'first'"
      :ImgSrc="ImgSrc"
      :ImgBgSrc="ImgBgSrc"
      :ImgMobBgSrc="ImgMobBgSrc"
      :ImgTabletBgSrc="ImgTabletBgSrc"
      :type="mainBannerType"
      :bannerBgColor="bannerBgColor"
      :bannerImg="bannerImg"
      :smallTitle="smallTitle"
      :smallSecondText="smallSecondText"
      :bannerPosition="bannerPosition"
      @bannerBtnClick="banerFlag = 'second'"
    />
    <MBannerStart
      v-else-if="banerFlag == 'second'"
      :ImgSrc="ImgSrc"
      :ImgBgSrc="ImgBgSrc"
      :ImgMobBgSrc="ImgMobBgSrc"
      :ImgTabletBgSrc="ImgTabletBgSrc"
      :type="secondBannerType"
      :bannerBgColor="bannerSecondBgColor"
      :bannerWrapBgColor="bannerWrapBgColor"
      :bannerImg="bannerImg"
      :smallTitle="smallTitle"
      :smallSecondText="smallSecondText"
      @bannerBtnClick="banerFlag = 'third'"
    />

    <!-- quiz -->
    <MQuiz
      v-else-if="banerFlag == 'third'"
      :questions="questions"
      :quizId="quizId"
      :accountView="accountView"
      :emailErrorMessage="emailErrorMessage"
      @onSendQuizForm="sendRouteParams"
      @isQuizComplete="isQuizComplete"
      @isAccountComplete="isAccountComplete"
      @resetErrors="resetErrors"
      @setEmailErrorMessage="setEmailErrorMessage"
    />
  </section>
</template>

<script>
import firstQuiz from '~/api/firstQuiz';
import MBannerStart from '~/components/_ui/m_banner_start/m_banner_start';
import MQuiz from '~/components/_ui/m_quiz/m_quiz';
import './s_main_banner_quiz.scss';

export default {
  name: 's-main-banner-quiz',
  components: {
    MBannerStart,
    MQuiz,
  },
  props: {
    ImgSrc: {
      type: String,
    },
    ImgBgSrc: {
      type: String,
    },
    ImgMobBgSrc: {
      type: String,
    },
    ImgTabletBgSrc: {
      type: String,
    },
    mainBannerType: {
      type: String,
    },
    accountView: {
      type: Boolean,
      default: false,
    },
    emailErrorMessage: {
      type: String,
    },
    baner: {
      type: String,
      default: '',
    },
    bannerPosition: {
      type: String,
    },
  },
  data() {
    return {
      formName: 'formQuiz',
      bannerBgColor: '#FF9E58',
      bannerSecondBgColor: '#FFD300',
      bannerTitleTxt: 'Профориентация ',
      bannerSecondTxt: 'Построй карьеру на основе своих талантов',
      dataQuiz: true,
      banerFlag: 'first',
      bannerImg: 'banner-second-bg.svg',
      smallTitle: 'Тест по выявлению профессиональных интересов ',
      smallSecondText: 'Прочитай вопрос и выбери один из четырех ответов',
      secondBannerType: 'small',
      bannerWrapBgColor: '#FFF',
      questions: [],
      quizId: null,
    };
  },

  watch: {
    baner() {
      this.banerFlag = this.baner;
    },
  },

  computed: {
    progress() {
      return (this.countPosition / this.count) * 100;
    },
  },
  methods: {
    sendRouteParams() {
      this.$router.push({
        name: 'account',
        params: {
          formName: this.formName,
        },
      });
    },
    isQuizComplete(form) {
      this.$emit('isQuizComplete', form);
    },
    isAccountComplete(form) {
      this.$emit('isAccountComplete', form);
    },
    resetErrors() {
      this.$emit('resetErrors');
    },
    setEmailErrorMessage(message) {
      this.$emit('setEmailErrorMessage', message);
    },
  },
  async mounted() {
    const response = await firstQuiz();
    const {
      id, name, smallDescription, questions,
    } = response.data;
    this.smallTitle = name;
    this.smallSecondText = smallDescription;
    this.questions = questions.data;
    this.quizId = id;
  },
};
</script>
