<template>
  <section class="s-reasons">
    <swiper class="s-reasons__box" :options="swiperOption">
      <swiper-slide v-for="item in items" :key="item.id">
        <AListElement :type="item.type" :img="item.img" :label="item.text" />
      </swiper-slide>
    </swiper>
  </section>
</template>

<script>
import AListElement from '~/components/_ui/a-listElement/a-listElement';
import { Swiper, SwiperSlide } from 'vue-awesome-swiper';
import './s_reasons.scss';

export default {
  name: 's-reasons',
  components: {
    AListElement,
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      swiperOption: {
        slidesPerView: 1,
        spaceBetween: 8,
        resistance: true,
        resistanceRatio: 0,
        allowTouchMove: false,
        breakpoints: {
          1199: {
            spaceBetween: 0,
          },
          767: {
            slidesPerView: 'auto',
            spaceBetween: 8,
            allowTouchMove: true,
          },
        },
      },
      items: [
        {
          id: 1,
          text: 'Система онлайн-диагностики',
          img: '/icons/s-reasons/system.svg',
          type: 'img',
        },
        {
          id: 2,
          text: 'Видеоролики о профессиях',
          img: '/icons/s-reasons/video.svg',
          type: 'img',
        },
        {
          id: 3,
          text: 'Твой цифровой профиль',
          img: '/icons/s-reasons/profile.svg',
          type: 'img',
        },
      ],
    };
  },
};
</script>
