<template>
  <section class="s-service">
    <div class="l-default">
      <div class="s-service__wrapper">
        <h2 class="s-service__title a-font_h3">{{ title }}</h2>
        <div class="s-service__subtitle a-font_xxl">{{ subtitle }}</div>
        <swiper class="s-service__items" :options="swiperOption">
          <swiper-slide class="s-service__item" v-for="(item, id) in items" :key="id">
            <div class="s-service__item-text a-font_xl-m">{{ item.text }}</div>
            <div class="s-service__item-img" :class="`s-service__item-img${item.class}`">
              <img :src="require(`~/assets/images/${item.img}`)" alt="" />
            </div>
          </swiper-slide>
        </swiper>
      </div>
    </div>
  </section>
</template>

<script>
import './s_service.scss';
import { Swiper, SwiperSlide } from 'vue-awesome-swiper';

export default {
  name: 's-service',
  components: {
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      title: 'Кому подойдет сервис?',
      subtitle: 'Ученикам с 8 по 11 классы, из любого города России:',
      items: [
        {
          text: 'Если ты не знаешь, с чего начать выбор профессии',
          img: 's-service/service-1.png',
          class: '--purple',
        },
        {
          text: 'Если выбираешь, куда идти учиться после школы',
          img: 's-service/service-2.png',
          class: '--red',
        },
        {
          text: 'Если хочешь узнать больше о себе и своих гибких навыках',
          img: 's-service/service-3.png',
          class: '--orange',
        },
      ],
      swiperOption: {
        slidesPerView: 1,
        spaceBetween: 20,
        resistance: true,
        resistanceRatio: 0,
        allowTouchMove: false,
        breakpoints: {
          1199: {
            slidesPerView: 3,
            spaceBetween: 20,
            allowTouchMove: true,
          },

          767: {
            slidesPerView: 'auto',
            spaceBetween: 12,
            allowTouchMove: true,
          },
        },
      },
    };
  },
};
</script>
