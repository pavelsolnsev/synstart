<template>
  <section class="s-work">
    <h2 class="s-work__title s-title">Как это работает?</h2>
    <swiper class="s-work__block" :options="swiperOption">
      <swiper-slide class="s-work__item" v-for="item in items" :key="item.id">
        <div class="s-work__item-pic">
          <img class="s-work__item-img-01" :src="require(`~/assets/images/work/${item.img}.png`)" alt="icon" />
          <img class="s-work__item-img-02" :src="require(`~/assets/images/work/${item.img}-h.png`)" alt="icon" />
        </div>
        <div class="s-work__item-content">
          <p class="s-work__item-title">{{ item.title }}</p>
          <p class="s-work__item-text">{{ item.text }}</p>
        </div>
      </swiper-slide>
    </swiper>
    <!-- <a-button label="Попробуй, это бесплатно!" @click="popupVisible = true"></a-button> -->
    <a-button
      v-if="!$store.getters['auth/isAuthenticated']"
      label="Попробуй, это бесплатно!"
      @click="scrollToBlock('s-main-banner-quiz--bottom')"
    ></a-button>
    <!-- <a-popup-question :visible="isPopupFlag" @close="popupVisible = false">
      <MFormRegQuestion
        v-if="currenForm == 'reg'"
        :title="formTitle"
        :checkboxText="checkboxText"
        :btnText="'Отправить'"
        :typeCtrl="typeCtrl"
        :typeBtn="typeBtn"
        :checked="true"
        @onSendRegForm="sendRouteParams"
        @formBtnClick="togglePopupStep"
      />
    </a-popup-question> -->
  </section>
</template>

<script>
import { Swiper, SwiperSlide } from 'vue-awesome-swiper';
// import APopupQuestion from '@/components/_ui/a_popup_question/a_popup_question';
import { AButton } from '@cwespb/synergyui';
import './s_work.scss';

export default {
  name: 's-work',
  components: {
    AButton,
    // APopupQuestion,
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      popupVisible: false,
      formName: false,
      flagFromCloseBtn: null,
      formTitle: 'Задать вопрос',
      checkboxText: `Согласен на обработку персональных данных, получение рассылок,
      а также c <a href="/convention"> политикой конфиденциальности</a>`,
      typeCtrl: 'checkbox',
      typeBtn: 'checkbox',
      checked: true,
      currenForm: 'reg',
      swiperOption: {
        slidesPerView: 1.2,
        spaceBetween: 0,
        resistance: true,
        resistanceRatio: 0,
        allowTouchMove: true,
        breakpoints: {
          576: {
            slidesPerView: 1.2,
          },
          767: {
            slidesPerView: 2.4,
          },
          991: {
            slidesPerView: 3.4,
          },
          1200: {
            slidesPerView: 4,
            allowTouchMove: false,
          },
        },
      },
      items: [
        {
          id: 1,
          title: 'Пройди',
          text: 'тесты и пойми, что тебе интересно, выяви свои сильные стороны',
          img: 'pic-01',
        },
        {
          id: 2,
          title: 'Узнай',
          text: 'какие профессии соответствуют твоим интересам и способностям',
          img: 'pic-02',
        },
        {
          id: 3,
          title: 'Посмотри',
          text: 'видео о профессиях и узнай больше о том, чем тебе предстоит заниматься',
          img: 'pic-03',
        },
        {
          id: 4,
          title: 'Сделай',
          text: 'осознанный выбор образования и карьеры!',
          img: 'pic-04',
        },
      ],
    };
  },
  computed: {
    isPopupFlag: {
      get() {
        return this.popupVisible;
      },
    },
  },
  methods: {
    togglePopupStep(formType) {
      this.currenForm = formType;
    },
    sendRouteParams(formName) {
      this.formName = formName;
      this.$router.push({
        name: 'account',
        params: {
          formName: this.formName,
        },
      });
    },
    scrollToBlock(targetClass) {
      const target = document.getElementsByClassName(targetClass);
      if (target) {
        target[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
  },
};
</script>
