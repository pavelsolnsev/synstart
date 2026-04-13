<template>
  <main class="main__wrapper">
    <SHeader
      :refs="this.$children"
      @openPopup="openPopup"
      @isMobileBtnClick="changeBanerHandler"
      :fixedBtnShow="fixedBtnShow"
    />
    <SMainBannerQuiz
      :ImgSrc="ImgSrc[0]"
      :ImgBgSrc="ImgBgSrc[0]"
      :ImgMobBgSrc="ImgMobBgSrc[0]"
      :ImgTabletBgSrc="ImgTabletBgSrc[0]"
      :emailErrorMessage="emailErrorMessage"
      mainBannerType="top"
      class="s-main-banner-quiz--main"
      bannerPosition="top"
      @isQuizComplete="isQuizComplete"
      @resetErrors="resetErrors"
      @setEmailErrorMessage="emailErrorMessage = $event"
    />
    <div class="l-default">
      <SWhy />
      <SLearn />
      <SCreators />
      <SWhom />
      <SWork />
      <!-- <SReasons /> -->
      <!-- <SLike /> -->
      <!-- <SScheme /> -->
      <!-- <SService /> -->
      <!-- <SHow /> -->
      <SReviews :reviews="reviews" />
      <SQuestions :questions="questions" />
      <SPartners id="partners" />
    </div>
    <SMainBannerQuiz
      :ImgSrc="ImgSrc[0]"
      :ImgBgSrc="ImgBgSrc[0]"
      :ImgMobBgSrc="ImgMobBgSrc[0]"
      :ImgTabletBgSrc="ImgTabletBgSrc[0]"
      :emailErrorMessage="emailErrorMessage"
      mainBannerType="top"
      class="s-main-banner-quiz--bottom"
      bannerPosition="top"
      @isQuizComplete="isQuizComplete"
      @resetErrors="resetErrors"
      @setEmailErrorMessage="emailErrorMessage = $event"
    />
    <SFooter :refs="this.$children" />
    <SPopupAuth
      :popupVisible="popupFlag"
      :afterQuiz="afterQuiz"
      :afterQuizEmail="afterQuizEmail"
      @closePopup="popupFlag = $event"
    />
  </main>
</template>

<script>
import register from '~/api/register';
import forceAuthorization from '~/api/forceAuthorization';
import usersMe from '~/api/usersMe';

export default {
  data() {
    return {
      // fromFormReg: true,
      popupFlag: false,
      afterQuiz: false,
      afterQuizEmail: '',
      smallTitle: 'Тест по выявлению профессиональных интересов ',
      smallSecondText: 'Прочитай вопрос и выбери один из четырех ответов',
      ImgSrc: ['main/banner_img.png'],
      ImgBgSrc: ['banner_bg-img.png', 'banner-bottom_bg-img.png'],
      ImgTabletBgSrc: ['banner_tablet-bg-img.png', 'banner-bottom_tablet-bg-img.png'],
      ImgMobBgSrc: ['banner-bottom_tablet-bg-img.png', 'banner-bottom_tablet-bg-img.png'],
      baner: '',
      emailErrorMessage: null,
      fixedBtnShow: false,
      reviews: [
        {
          name: 'Ярослав',
          description: '13 лет, 8 класс',
          // eslint-disable-next-line max-len
          text: 'Я учусь в 8 классе. Родители спрашивали, кем я хочу стать. Учительница предложила пройти демо-профориентацию на этой платформе. Я ответил на вопросы, прочитал результаты и лучше понял, какие профессии мне ближе.',
          raiting: '4.5',
        },
        {
          name: 'Алина',
          description: '15 лет, 10 класс',
          // eslint-disable-next-line max-len
          text: 'Я прошла профориентацию, чтобы понять, куда поступать. В семье хотели педагогическое направление, а мне ближе дизайн. Тесты на демо-платформе помогли структурировать интересы и обсудить выбор с родителями.',
          raiting: '4.5',
        },
        {
          name: 'Диана',
          description: '14 лет, 8 класс',
          // eslint-disable-next-line max-len
          text: 'После 9 класса было непонятно, куда двигаться: школа, колледж, какие предметы для ЕГЭ. Демо-тесты помогли сориентироваться; стало яснее, что интересует IT-направление.',
          raiting: '4.5',
        },
        {
          name: 'Мария',
          description: 'мама Лизы, ученицы 9 класса',
          // eslint-disable-next-line max-len
          text: 'У дочери много интересов, с выбором профессии было сложно. Прошли демо-диагностику на платформе — стало проще обсудить сильные стороны и возможные направления.',
          raiting: '4.5',
        },
      ],
      questions: [
        {
          title: 'Что я получу в результате?',
          // eslint-disable-next-line max-len
          text: 'Интерактивные тесты формируют условный цифровой профиль: учитываются интересы и навыки. Алгоритм подбирает идеи профессий; чем больше тестов в демо, тем богаче картина (в реальном продукте точность зависела бы от бэкенда).',
          isActive: false,
        },
        {
          title: 'Сколько времени это займет?',
          // eslint-disable-next-line max-len
          text: 'Первый тест займет не больше 10 минут. После регистрации в личном кабинете тебе будут предложены еще 11 тестов на гибкие навыки, на каждый из них уйдет от 2 до 18 минут. Необязательно проходить их все сразу. Можно выбрать те, которые ты пройдешь в первую очередь, а потом вернуться к прохождению остальных.',
          isActive: false,
        },
        {
          title: 'Достоверны ли результаты тестов и рекомендации?',
          // eslint-disable-next-line max-len
          text: 'Механизмы диагностики и составления рекомендаций по профессиям разработаны ведущими специалистам по детской психологии и карьерному консультированию на основе валидных методик психодиагностики. При этом тесты не могут учесть все твои индивидуальные особенности и обстоятельства, поэтому мы советуем воспринимать результаты и рекомендации как отправную точку в поиске своего призвания.',
          isActive: false,
        },
        {
          title: 'Какие профессии рекомендуют?',
          // eslint-disable-next-line max-len
          text: 'В демо представлен набор профессий по индустриям (контент может быть сокращён или заменён). Это пример структуры каталога без привязки к конкретному вузу или заказчику.',
          isActive: false,
        },
      ],
    };
  },

  head() {
    return {
      bodyAttrs: {
        class: 'bg-gray',
      },
    };
  },

  watch: {
    popupFlag() {
      this.hideYScroll();
    },
  },

  methods: {
    hideYScroll() {
      const htmlWrapper = document.querySelector('html');
      const bodyWrapper = document.querySelector('body');

      if (this.popupFlag) {
        htmlWrapper.style.overflow = 'hidden';
        bodyWrapper.style.overflow = 'hidden';
      } else {
        htmlWrapper.style.overflow = 'initial';
        bodyWrapper.style.overflow = 'initial';
      }
    },
    resetErrors() {
      this.emailErrorMessage = null;
    },
    openPopup() {
      this.popupFlag = true;
    },
    async isQuizComplete(form) {
      await this.sendFormToLander(form);
      try {
        await register(form);
        /* this.sendFormToLander(form); */
        localStorage.setItem('mainQuizPage', 'main');
        this.afterQuizEmail = form.email;
        this.popupFlag = true;
        this.afterQuiz = true;
        // this.$store.commit('auth/SET_PAYLOAD', { access_token: resp.token });
        // if (resp.data.role === 'admin') window.location.replace('/admin');
        // if (resp.data.role === 'student') window.location.replace('/account');
      } catch (err) {
        this.emailErrorMessage = err.response?.data?.errors?.email[0];
      }
    },
    sendFormToLander(user) {
      const utms = JSON.parse(localStorage.getItem('utms'));
      // utms.utm_medium = `школа/колледж - ${user?.school} | класс/курс - ${user?.grade}`;
      const requestData = {
        name: user?.name,
        phone: user?.phone,
        email: user?.email,
        // 'comments[школа/колледж]': user?.school,
        // 'comments[класс/курс]': user?.grade,
        // 'comments[город]': user?.city,
        mergelead: `name_${user?.name}_email_${user?.email}`,
        url_location: this.buildUrlByUtms(utms),
      };
      this.$lander.send(requestData).then(() => {});
    },
    buildUrlByUtms(queryParams) {
      let params = '';
      const rapamsList = Object.keys(queryParams).filter((parameter) => queryParams[parameter]);
      const url = `${window.location.href.split('?')[0]}${rapamsList.length ? '?' : ''}`;
      rapamsList.forEach((key, i) => {
        const isLastItem = rapamsList.length - 1 !== i ? '&' : '';
        if (queryParams[key]) params = `${params}${key}=${queryParams[key]}${isLastItem}`;
      });

      return `${url}${params}`;
    },
    changeBanerHandler() {
      this.fixedBtnShow = false;
      this.baner = 'second';
    },
  },
  async mounted() {
    const setUtmStorage = { ...JSON.parse(localStorage.getItem('utms')), ...this.$route.query };
    localStorage.setItem('utms', JSON.stringify(setUtmStorage));
    if (this.$route.query.form === 'reset') {
      this.popupFlag = true;
    }
    if (this.$route.query.force_auth_token) {
      await forceAuthorization(this.$route.query.force_auth_token)
        .then(async (force) => {
          this.$store.commit('auth/SET_PAYLOAD', { access_token: force.data.token });
          await usersMe(force.data.token).then((user) => {
            if (user.data.role === 'admin') this.$router.push('/admin');
            if (user.data.role === 'student') this.$router.push('/account');
          });
        })
        .catch((e) => {
          console.error('Force authorization error', e);
        });
    }
  },
};
</script>
