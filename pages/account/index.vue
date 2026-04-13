<template>
  <div class="l-default">
    <SHeader :refs="this.$children" />
    <SAccountProfileNew :updateUserData="updateUserData" @showMessage="showMessage" />

    <SAccountProfessions
      v-if="isPassedAnyLkTest"
      description="Мы подбираем подходящие тебе профессии по
       твоим навыкам. Чем больше пройдешь тестов, тем точнее рекомендации."
      :typeFlow="false"
      :professions="professions"
    />
    <SAccountIndustry
      v-else-if="isPassedMainTest"
      subtitle="На основании первого теста мы подобрали наиболее подходящие для тебя направления"
      :cardsList="industriesList"
    />
    <SMainBannerQuiz
      v-if="!isPassedMainTest"
      :ImgSrc="ImgSrc[0]"
      :ImgBgSrc="ImgBgSrc[0]"
      :ImgMobBgSrc="ImgMobBgSrc[0]"
      :ImgTabletBgSrc="ImgTabletBgSrc[0]"
      :bannerImg="bannerImg"
      :smallTitle="smallTitle"
      :smallSecondText="smallSecondText"
      :accountView="true"
      bannerPosition="top"
      mainBannerType="img-right"
      secondBannerType="small"
      bannerWrapBgColor="#FFF"
      class="s-main-banner-quiz--bottom"
      @isAccountComplete="isAccountComplete"
    />
    <SAccountTests
      v-if="isPassedMainTest"
      :skills="userSkills"
      :professions="professions"
      @updateSkillsList="getUserSkills"
      @updateProfessions="updateUserProfessions"
    />
    <section v-if="isPassedMainTest" class="s-account__row">
      <SAccountChart :cardsList="industriesListCopy" :key="key" />
      <SAccountTestsScale :skills="userSkills" />
    </section>
    <SAccountIndustry v-if="isPassedAnyLkTest" :cardsList="industriesList" />
    <!-- <SAccountBannerQuiz
      v-if="isPassedMainTest"
      :ImgSrc="ImgSrc[1]"
      :ImgBgSrc="ImgBgSrc[1]"
      :ImgMobBgSrc="ImgMobBgSrc[1]"
      :ImgTabletBgSrc="ImgTabletBgSrc[1]"
      :bannerImg="bannerImg"
      :smallTitle="smallTitle"
      :smallSecondText="smallSecondText"
      secondBannerType="small"
      bannerWrapBgColor="#FFFFFF"
    /> -->
    <SFooter :refs="this.$children" />
    <SAccountModalWelcome
      :cardsList="industriesList"
      :popupFlag="popupFlag"
      @togglePopup="popupFlag = $event"
      :modalData="modalData"
      @send-modal-data="sendModalData"
    />
    <SAccountModalCompact
      :popupFlag="popupFlagShort"
      @togglePopup="popupFlagShort = $event"
      :modalDataB="modalDataShort"
      @send-modal-data="sendModalData"
    />
    <SAccountModalShort
      :cardsList="industriesList"
      :popupFlag="popupFlagFinish"
      :modalDataC="modalDataFinish"
      @togglePopup="popupFlagFinish = $event"
    />
    <SAdminMessage :message="message" @closePopup="message.visible = false" />
  </div>
</template>

<script>
import saveQuiz from '~/api/saveQuiz';
import getDirectoryIndustrial from '~/api/directoryIndustrial';
import getUserProfessions from '~/api/userProfessions';
import getUserSkills from '~/api/userSkills';
/* import getProfessions from '~/api/professions'; */
import checkQuiz from '~/api/checkQuiz';
import getUserMe from '~/api/usersMe';
import updateUserProfile from '~/api/updateUserProfile';

export default {
  data() {
    return {
      dataQuiz: '',
      token: '',
      ImgAvatar: 'placeimg_110_110_people.png',
      ImgSrc: ['main/banner_img.png'],
      ImgBgSrc: ['banner_bg-img.png', 'banner-bottom_bg-img.png'],
      ImgTabletBgSrc: ['banner_tablet-bg-img.png', 'banner-bottom_tablet-bg-img.png'],
      ImgMobBgSrc: ['banner_mob-bg-img.png', 'banner-bottom_tablet-bg-img.png'],
      bannerImg: 'writing.svg',
      smallTitle: 'Твоя осознанность',
      mainQuizPage: null,
      smallSecondText: 'Подскажет, как сделать осознанный выбор и не ошибиться',
      popupFlag: false,
      popupFlagShort: false,
      popupFlagFinish: false,
      btnDisabled: true,
      modalData: [
        {
          title: 'Привет! Давай знакомиться! Откуда&nbsp;ты?',
          type: 'city',
        },
        {
          title: 'Ещё пара вопросов&nbsp;&mdash; и&nbsp;всё! Скажи, когда ты&nbsp;родился?',
          label: 'Выбери год рождения',
          type: 'year',
          items: [
            { value: '2000' }, // welcome
            { value: '2001' },
            { value: '2002' },
            { value: '2003' },
            { value: '2004' },
            { value: '2005' },
            { value: '2006' },
            { value: '2007' },
            { value: '2008' },
            { value: '2009' },
            { value: '2010' },
            { value: '2011' },
          ],
        },
        {
          title: 'В&nbsp;каком ты&nbsp;классе/курсе?',
          label: 'Выбери класс/курс',
          type: 'course',
          items: [
            { value: '7 класс' },
            { value: '8 класс' },
            { value: '9 класс' },
            { value: '10 класс' },
            { value: '11 класс' },
            { value: '1 курс' },
            { value: '2 курс' },
            { value: '3 курс' },
          ],
        },
        {
          title: 'Ах, да! Чуть не&nbsp;забыли...',
          subtitle:
            'Ты&nbsp;отлично справился с&nbsp;первым тестом и&nbsp;мы&nbsp;уже составили для тебя первые рекомендации!',
          // eslint-disable-next-line max-len
          description:
            // eslint-disable-next-line max-len
            'Пройди больше тестов, узнай свои сильные стороны, а&nbsp;мы&nbsp;порекомендуем наиболее подходящие профессии именно для тебя!',
          cards: true,
        },
      ],
      modalDataShort: [
        {
          title: 'Привет! Давай знакомиться! Откуда&nbsp;ты?',
          type: 'city',
        },
        {
          title: 'Ещё пара вопросов&nbsp;&mdash; и&nbsp;всё! Скажи, когда ты&nbsp;родился?',
          label: 'Выбери год рождения',
          type: 'year',
          items: [
            { value: '2000' }, // compact
            { value: '2001' },
            { value: '2002' },
            { value: '2003' },
            { value: '2004' },
            { value: '2005' },
            { value: '2006' },
            { value: '2007' },
            { value: '2008' },
            { value: '2009' },
            { value: '2010' },
            { value: '2011' },
          ],
        },
        {
          title: 'В&nbsp;каком ты&nbsp;классе/курсе?',
          label: 'Выбери класс/курс',
          type: 'course',
          items: [
            { value: '7 класс' },
            { value: '8 класс' },
            { value: '9 класс' },
            { value: '10 класс' },
            { value: '11 класс' },
            { value: '1 курс' },
            { value: '2 курс' },
            { value: '3 курс' },
          ],
        },
      ],
      modalDataFinish: [
        {
          title: 'Ах, да! Чуть не&nbsp;забыли...',
          subtitle:
            'Ты&nbsp;отлично справился с&nbsp;первым тестом и&nbsp;мы&nbsp;уже составили для тебя первые рекомендации!',
          // eslint-disable-next-line max-len
          description:
            // eslint-disable-next-line max-len
            'Пройди больше тестов, узнай свои сильные стороны, а&nbsp;мы&nbsp;порекомендуем наиболее подходящие профессии именно для тебя!',
          cards: true,
        },
      ],
      userSkills: [],
      industriesList: [],
      industriesListCopy: [],
      professions: [],
      professionsIndustries: [],
      isPassedMainTest: undefined, // тест на главной странице
      isPassedAnyLkTest: false,
      key: 1,
      message: {
        visible: false,
        title: '',
      },
      updateUserData: false,
    };
  },
  head() {
    return {
      bodyAttrs: {
        class: 'bg-gray',
      },
    };
  },
  computed: {
    getAvatar() {
      if (this.ImgAvatar !== '') return 'placeimg_110_110_people.png';
      return 'a-avatar--none.png';
    },
  },
  watch: {
    isPassedMainTest: {
      handler() {
        this.checkPopup();
      },
      deep: true,
    },
  },
  methods: {
    async checkPassingMainQuiz() {
      this.dataQuiz = JSON.parse(localStorage.getItem('dataQuiz'));

      // const response = await checkQuiz('/main');
      // this.isPassedMainTest = response?.data?.passedAt;

      const checkQuizRequest = async () => {
        await checkQuiz('/main').then((response) => {
          this.isPassedMainTest = response?.data?.passedAt;
        });
      };

      await checkQuizRequest();

      if (this.dataQuiz && !this.isPassedMainTest) {
        await saveQuiz(this.dataQuiz).then(async (results) => {
          const recommendedIndustries = [];
          results.data.forEach((industry) => {
            recommendedIndustries.push(industry.name);
          });
          await getUserMe().then((user) => {
            const utms = JSON.parse(localStorage.getItem('utms'));
            // utms.utm_medium = `школа/колледж - ${user?.data?.school} | класс/курс - ${user?.data?.grade}`;
            const requestData = {
              name: user?.data?.name,
              lastName: user?.data?.surname,
              phone: user?.data?.phone,
              email: user?.data?.email,
              // 'comments[школа/колледж]': user?.data?.school,
              // 'comments[класс/курс]': user?.data?.grade,
              // 'comments[город]': user?.data?.city,
              'comments[Рекомендуемые индустрии]': recommendedIndustries.join(', '),
              mergelead: `name_${user?.data?.name}_email_${user?.data?.email}`,
              url_location: this.buildUrlByUtms(utms),
            };
            this.$lander.send(requestData).then(async () => {
              await checkQuizRequest();
            });
          });
        });
      }

      /* const user = await getUserMe();
      this.$store.dispatch('putUserData', user.data); */
      this.mainQuizPage = localStorage.getItem('mainQuizPage');

      this.checkPopup();
    },
    checkPopup() {
      getUserMe().then((user) => {
        if (user.data.city === null) {
          localStorage.setItem('popupFlagShow', true);
          if (localStorage.getItem('popupFlagShow') && this.isPassedMainTest === undefined) {
            // попап без теста на главной
            this.popupFlagShort = true;
            this.popupFlag = false;
          } else if (localStorage.getItem('popupFlagShow')) {
            // попап с тестом на главной
            this.popupFlagShort = false;
            this.popupFlag = true;
          } else {
            console.error('error');
          }
          // eslint-disable-next-line max-len
        } else if (
          localStorage.getItem('mainQuizPage', 'account')
          && !localStorage.getItem('dontShowQuize')
          && !localStorage.getItem('popupShort')
        ) {
          // попап после тестирования в лк
          this.popupFlagShort = false;
          this.popupFlag = false;
          this.popupFlagFinish = true;
        }
      });
    },
    async integrationListIndustries() {
      this.industriesList = await getDirectoryIndustrial('');
      this.industriesListCopy = [...this.industriesList];
      this.industriesList.sort((a, b) => b.rating - a.rating);

      // берем первые три индекса (первые три идндустрии с самым большим рейтингом),
      // чтобы потом по ним выбрать профессии
      /* const filterByIndustries = [];
      this.industriesList.forEach((card, index) => {
        if (index <= 2) {
          filterByIndustries.push(card.name);
        }
      }); */
      this.key += this.key;
      /* this.professions.forEach((profession) => {
      const industryName = profession.industries;
      this.professionsIndustries.push(industryName?.data[0].name);
    });

    // добавляем в массив профессий поле индустрии
    this.professions = this.professions.map((profession, index) => {
      const industryName = this.professionsIndustries[index];
      return { ...profession, industryName };
    }); */

      // фильтруем массив профессий по первым трем индустриям
      /* this.professions = this.professions.filter((profession) => filterByIndustries.includes(profession.industry));
    let topIndustries = [];
    const firstInd = this.professions.filter((profession) => filterByIndustries[0].includes(profession.industry));
    const secondInd = this.professions.filter((profession) => filterByIndustries[1].includes(profession.industry));
    const thirdInd = this.professions.filter((profession) => filterByIndustries[2].includes(profession.industry));
    topIndustries = [
      firstInd[0],
      secondInd[0],
      thirdInd[0],
      ...firstInd.slice(1),
      ...secondInd.slice(1),
      ...thirdInd.slice(1),
    ];
    this.professions = topIndustries; */
    },
    async getUserSkills() {
      this.userSkills = await getUserSkills(this.token);
      this.isPassedAnyLkTest = this.userSkills.some((skill) => skill.score !== null);
    },
    async sendModalData(data) {
      let id = null;
      await getUserMe().then((user) => {
        id = user.data.id;
        const requestData = {
          name: user.data.name,
          phone: user.data.phone,
          email: user.data.email,
          'comments[город]': data.city,
          'comments[регион]': data.region,
          'comments[год рождения]': data.year,
          'comments[класс/курс]': data.course,
          mergelead: `name_${user.data.name}_email_${user.data.email}`,
        };

        this.$lander.send(requestData).then(() => {});
      });

      const requestData = new FormData();
      requestData.append('city', data.city);
      requestData.append('area', data.region);
      requestData.append('birthday', `${data.year}-01-01`);
      requestData.append('grade', data.course);
      requestData.append('_method', 'PATCH');

      try {
        await updateUserProfile(requestData, id).then(() => {
          this.updateUserData = true;
          localStorage.removeItem('popupFlagShow');
          if (this.popupFlagShort === true) {
            // localStorage.setItem('popupShort', 'full');
            this.popupFlagShort = false;
          } else {
            this.popupFlag = false;
            localStorage.setItem('popupShort', true);
          }
        });
      } catch (err) {
        this.showMessage({ visible: true, title: 'Что-то пошло не так...' });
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
        'comments[Тест]': JSON.stringify(localStorage.getItem('dataQuiz')),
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
    async isAccountComplete() {
      localStorage.setItem('mainQuizPage', 'account');
      localStorage.removeItem('popupShort');
      window.location.reload();
    },
    async saveQuiz() {
      await saveQuiz(this.dataQuiz);
    },
    showMessage(message) {
      this.message = message;
    },
    async updateUserProfessions() {
      this.professions = await getUserProfessions(this.token);
    },
  },
  async mounted() {
    await this.getUserSkills();
    await this.checkPassingMainQuiz();
    await this.integrationListIndustries();
    await this.updateUserProfessions();
  },
};
</script>

<style scoped lang="scss">
@import '@/assets/styles/tools/mixins';

.s-account {
  &__row {
    display: flex;
    justify-content: space-between;
    margin: 0 rem(-10) rem(20);
    @media all and (max-width: 991px) {
      flex-direction: column;
      width: 100%;
      margin: 0 0 rem(20);
    }
    @media all and (max-width: 767px) {
      margin: 0 0 rem(8);
    }
  }
}
</style>
