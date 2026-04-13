<template>
  <section class="s-reviews">
    <h2 class="s-reviews__title s-title">{{ title }}</h2>
    <swiper class="s-reviews__slider" :options="swiperOption">
      <swiper-slide v-for="(review, id) in reviews" :key="id" class="s-reviews__slide">
        <div class="s-reviews__top">
          <div class="s-reviews__raiting">
            <div class="s-reviews__raiting-star">
              <svg width="20" height="20" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M8 0L10.2101 4.9581L15.6085 5.52786L11.576 9.1619L12.7023 14.4721L8 11.76L3.29772 14.4721L4.42403 9.1619L0.391548 5.52786L5.78993 4.9581L8 0Z"
                  fill="#FFD300"
                />
              </svg>
            </div>
            <div class="s-reviews__raiting-numbers a-font_l">{{ review.raiting }}/{{ raitingMax }}</div>
          </div>
          <div class="s-reviews__user">
            <div class="s-reviews__user-img" v-if="review.img">
              <img src="" alt="" />
            </div>
            <!-- <div class="s-reviews__user-initial" v-else v-html="getInitials(review.name)"></div> -->
            <div class="s-reviews__user-initial" v-else></div>
            <div class="s-reviews__user-info">
              <div class="s-reviews__user-name a-font_l">{{ review.name }}</div>
              <div class="s-reviews__user-description a-font_m">{{ review.description }}</div>
            </div>
          </div>
        </div>
        <div class="s-reviews__text a-font_l">{{ review.text }}</div>
      </swiper-slide>
    </swiper>
    <div class="swiper-pagination"></div>
    <div class="swiper-nav">
      <div class="swiper-nav-button swiper-button-prev">
        <svg width="6" height="14" viewBox="0 0 6 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 1L1 7.3L5 13" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <div class="swiper-nav-button swiper-button-next">
        <svg width="6" height="14" viewBox="0 0 6 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1L5 7.3L1 13" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </div>
    <!-- <div class="swiper-scrollbar"></div> -->
  </section>
</template>

<script>
import './s_reviews.scss';
import { Swiper, SwiperSlide } from 'vue-awesome-swiper';

export default {
  name: 's-reviews',

  props: {
    reviews: {
      type: Array,
    },
  },

  components: {
    Swiper,
    SwiperSlide,
  },

  data() {
    return {
      title: 'Отзывы',
      raitingMax: 5,
      swiperOption: {
        slidesPerView: 1.2,
        spaceBetween: 20,
        resistance: true,
        resistanceRatio: 0,
        allowTouchMove: true,
        pagination: {
          el: '.s-reviews .swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.s-reviews .swiper-button-next',
          prevEl: '.s-reviews .swiper-button-prev',
        },
        breakpoints: {
          576: {
            slidesPerView: 1.2,
          },
          767: {
            slidesPerView: 2.2,
            spaceBetween: 15,
          },
          1200: {
            slidesPerView: 2,
          },
        },
      },
    };
  },

  methods: {
    // getInitials(str) {
    //   const strArray = str.split(' ');
    //   let strRes = '';
    //   strArray.forEach((el, i) => {
    //     if (i < 2) {
    //       strRes += el.substr(0, 1);
    //     }
    //   });
    //   return strRes;
    // },
  },
};
</script>
