<template>
  <section class="s-learn">
    <h2 class="s-learn__title s-title">Если ты учишься в 8–11 классе в любом городе России</h2>
    <swiper class="s-learn__box" :options="swiperOption">
      <swiper-slide class="s-learn__item" v-for="item in items" :key="item.id">
        <div class="s-learn__item-content">
          <p class="s-learn__item-title" v-html="item.title"></p>
        </div>
        <div class="s-learn__item-decoration">
          <img
            :src="require(`~/assets/images/learn/icon-0${item.id}-1.png`)"
            alt="decoration"
            class="s-learn__item-decoration-img _item-01 _show"
          />

          <img
            :src="require(`~/assets/images/learn/icon-0${item.id}.png`)"
            alt="decoration"
            class="s-learn__item-decoration-img _item-01 _hover"
          />
          <img
            :src="require(`~/assets/images/learn/icon-0${item.id}.png`)"
            alt="decoration"
            class="s-learn__item-decoration-img _item-02 _hover"
          />
          <img
            :src="require(`~/assets/images/learn/icon-0${item.id}.png`)"
            alt="decoration"
            class="s-learn__item-decoration-img _item-03 _hover"
          />
          <img
            :src="require(`~/assets/images/learn/icon-0${item.id}.png`)"
            alt="decoration"
            class="s-learn__item-decoration-img _item-04 _hover"
          />
          <img
            :src="require(`~/assets/images/learn/icon-0${item.id}.png`)"
            alt="decoration"
            class="s-learn__item-decoration-img _item-05 _hover"
          />
          <img
            :src="require(`~/assets/images/learn/icon-0${item.id}.png`)"
            alt="decoration"
            class="s-learn__item-decoration-img _item-06 _hover"
          />
        </div>
      </swiper-slide>
    </swiper>
    <p class="s-learn__description">Присоединяйся! И мы поможем тебе осознанно выбрать образование и карьеру!</p>
  </section>
</template>

<script>
import { Swiper, SwiperSlide } from 'vue-awesome-swiper';
import './s_learn.scss';

export default {
  name: 's-learn',
  components: {
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      swiperOption: {
        slidesPerView: 1.2,
        spaceBetween: 20,
        resistance: true,
        resistanceRatio: 0,
        allowTouchMove: true,
        breakpoints: {
          576: {
            slidesPerView: 1.6,
          },
          767: {
            slidesPerView: 2.6,
            spaceBetween: 10,
          },
          1200: {
            slidesPerView: 3,
            spaceBetween: 20,
            allowTouchMove: false,
          },
        },
      },
      items: [
        {
          id: 1,
          title: 'Не знаешь, с чего начать <br/>выбор профессии',
        },
        {
          id: 2,
          title: 'Выбираешь, куда идти <br/>учиться после школы',
        },
        {
          id: 3,
          title: 'Хочешь узнать больше о себе <br/>и своих гибких навыках',
        },
      ],
    };
  },
};
</script>
