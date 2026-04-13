<template>
  <div :class="['m-banner-start', { ...bannerClasses }]">
    <!-- banner-1 -->
    <template v-if="type === 'vertical'">
      <div class="m-banner-start__test-number" v-if="testNumber">{{ testNumber }}</div>
      <div class="m-banner-start__box">
        <div class="m-banner-start__content">
          <h1 class="m-banner-start__title a-font_h1" v-html="smallTitle"></h1>
          <p class="m-banner-start__subtitle a-font_h6" v-html="smallSecondText"></p>
        </div>
        <div class="m-banner-start__img" v-if="bannerImg">
          <img :src="require(`~/assets/images/${bannerImg}`)" alt="image" />
        </div>
        <div class="m-banner-start__bottom">
          <a-button
            class="m-banner-start__button"
            :bgColor="btnBgColor"
            :label="btnLabel"
            size="large"
            @click="handleButtonClick(bannerBtnTarget, bannerBtnFlag)"
          ></a-button>
        </div>
      </div>
    </template>

    <!-- banner-2 -->
    <template v-else-if="type === 'small'">
      <div class="m-banner-start__box">
        <div class="m-banner-start__content">
          <h1 class="m-banner-start__title a-font_h1" v-html="smallTitle"></h1>
          <p class="m-banner-start__subtitle a-font_h6" v-html="smallSecondText"></p>
        </div>
        <div class="m-banner-start__bottom">
          <a-button
            class="m-banner-start__button"
            bgColor="accent"
            label="Начать"
            size="large"
            @click="handleButtonClick"
          ></a-button>
          <div class="m-banner-start__time">
            <div class="m-banner-start__time-title">Время прохождения</div>
            <div class="m-banner-start__time-value">
              <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 5.75C12 5.55109 11.921 5.36032 11.7803 5.21967C11.6397 5.07902 11.4489 5 11.25 5C11.0511 5 10.8603 5.07902 10.7197 5.21967C10.579 5.36032 10.5 5.55109 10.5 5.75V14C10.5 14.1322 10.535 14.262 10.6014 14.3764C10.6678 14.4907 10.7632 14.5854 10.878 14.651L16.128 17.651C16.3003 17.7441 16.5022 17.7661 16.6905 17.7124C16.8788 17.6586 17.0386 17.5333 17.1358 17.3633C17.2329 17.1933 17.2597 16.992 17.2104 16.8024C17.1612 16.6129 17.0397 16.4502 16.872 16.349L12 13.565V5.75Z"
                  fill="white"
                />
                <path
                  d="M12 24.5C15.1826 24.5 18.2348 23.2357 20.4853 20.9853C22.7357 18.7348 24 15.6826 24 12.5C24 9.3174 22.7357 6.26516 20.4853 4.01472C18.2348 1.76428 15.1826 0.5 12 0.5C8.8174 0.5 5.76516 1.76428 3.51472 4.01472C1.26428 6.26516 0 9.3174 0 12.5C0 15.6826 1.26428 18.7348 3.51472 20.9853C5.76516 23.2357 8.8174 24.5 12 24.5ZM22.5 12.5C22.5 15.2848 21.3938 17.9555 19.4246 19.9246C17.4555 21.8938 14.7848 23 12 23C9.21523 23 6.54451 21.8938 4.57538 19.9246C2.60625 17.9555 1.5 15.2848 1.5 12.5C1.5 9.71523 2.60625 7.04451 4.57538 5.07538C6.54451 3.10625 9.21523 2 12 2C14.7848 2 17.4555 3.10625 19.4246 5.07538C21.3938 7.04451 22.5 9.71523 22.5 12.5Z"
                  fill="white"
                />
              </svg>
              10 минут
            </div>
          </div>
        </div>
        <div class="m-banner-start__img" v-if="ImgSrc">
          <img :src="require(`~/assets/images/${ImgSrc}`)" alt="image" />
        </div>
        <div class="m-banner-start__decoration">
          <swiper class="m-banner-start__swiper" :options="swiperOption">
            <swiper-slide class="m-banner-start__swiper-slide" v-for="(item, id) in bannerSlides" :key="id">
              <img :src="require(`~/assets/images/main/${item.img}`)" alt="image" />
            </swiper-slide>
          </swiper>
        </div>
      </div>
    </template>

    <!-- banner-3 -->
    <template v-else>
      <div class="m-banner-start__box">
        <div class="m-banner-start__content">
          <div class="m-banner-start__info" v-if="bannerPosition == 'top'">
            <h1 class="m-banner-start__title" v-html="bannerTopTitleTxt"></h1>
            <p class="m-banner-start__subtitle">{{ bannerTopSecondTxt }}</p>
          </div>

          <div class="m-banner-start__info" v-else>
            <h1 class="m-banner-start__title">{{ bannerBottomTitleTxt }}</h1>
            <p class="m-banner-start__subtitle">{{ bannerBottomSecondTxt }}</p>
          </div>

          <template v-if="$store.getters['auth/isAuthenticated'] && $route.path !== '/'">
            <a-button
              class="m-banner-start__button a-button--main"
              bg-color="accent"
              label="Пройти тест"
              @click="handleButtonClick"
            >
            </a-button>
          </template>
          <template v-else-if="!$store.getters['auth/isAuthenticated']">
            <a-button
              class="m-banner-start__button a-button--main"
              bg-color="accent"
              label="Пройти тест"
              @click="handleButtonClick"
            >
            </a-button>
          </template>
        </div>
        <div class="m-banner-start__img" v-if="ImgSrc">
          <img :src="require(`~/assets/images/${ImgSrc}`)" alt="image" />
        </div>
        <div class="m-banner-start__decoration">
          <swiper class="m-banner-start__swiper" :options="swiperOption">
            <swiper-slide class="m-banner-start__swiper-slide" v-for="(item, id) in bannerSlides" :key="id">
              <img :src="require(`~/assets/images/main/${item.img}`)" alt="image" />
            </swiper-slide>
          </swiper>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import { Swiper, SwiperSlide } from 'vue-awesome-swiper';
import './m_banner_start.scss';

export default {
  name: 'MMbanner',
  components: {
    AButton,
    Swiper,
    SwiperSlide,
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
    type: {
      type: String,
    },
    bannerBgColor: {
      type: String,
    },
    bannerWrapBgColor: {
      type: String,
    },
    bannerImg: {
      type: String,
    },
    smallTitle: {
      type: String,
    },
    smallSecondText: {
      type: String,
    },
    testNumber: {
      type: String,
    },
    btnBgColor: {
      type: String,
    },
    btnLabel: {
      type: String,
    },
    bannerBtnTarget: {
      type: String,
    },
    bannerBtnFlag: {
      type: String,
    },
    bannerPosition: {
      type: String,
    },
  },
  data: () => ({
    bannerTopTitleTxt: 'Раскрой <br/><span>свои</span> таланты',
    bannerTopSecondTxt: 'Бесплатная платформа по профориентации для школьников 8-11 классов',

    bannerBottomTitleTxt: 'Пройди бесплатную профориентацию',
    bannerBottomSecondTxt: 'Любимая профессия — залог успешной карьеры!',

    dataQuiz: true,
    banerFlag: 'first',

    windowWidth: null,
    mobileBreakPoint: 767,
    isMobile: null,
    swiperOption: {
      slidesPerView: 1,
      spaceBetween: 8,
      centeredSlides: true,
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
        reverseDirection: true,
      },
    },
    bannerSlides: [
      {
        id: 1,
        img: 'icon-01.png',
      },
      {
        id: 2,
        img: 'icon-02.png',
      },
      {
        id: 3,
        img: 'icon-03.png',
      },
      {
        id: 4,
        img: 'icon-04.png',
      },
      {
        id: 5,
        img: 'icon-05.png',
      },
    ],
  }),

  watch: {
    windowWidth() {
      this.isMobile = this.windowWidth < this.mobileBreakPoint;
    },
  },

  methods: {
    handleResize() {
      this.windowWidth = window.innerWidth;
    },

    handleButtonClick(key, flag) {
      this.$emit('bannerBtnClick', key, flag);
    },
  },

  computed: {
    bannerClasses() {
      return {
        [`m-banner-start--${this.type}`]: this.type,
      };
    },
  },

  beforeDestroy() {
    window.removeEventListener('resize', () => {
      this.handleResize();
    });
  },

  mounted() {
    window.addEventListener('resize', () => {
      this.handleResize();
    });
    this.handleResize();
  },
};
</script>
