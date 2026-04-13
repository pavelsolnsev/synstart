<template>
  <nav class="menu-horizontal">
    <swiper class="menu-horizontal__box" :options="swiperOption">
      <template v-for="item in navLinks">
        <swiper-slide v-if="item.active" :key="item.id">
          <a
            v-if="route === 'index'"
            href="#"
            class="menu-horizontal__link"
            @click.prevent="scrollToBlock(item.tagetClass)"
            >{{ item.text }}</a
          >
          <nuxt-link
            v-else
            :to="`/#${item.href}`"
            class="menu-horizontal__link"
            @click.prevent="scrollToBlock(item.tagetClass)"
            >{{ item.text }}</nuxt-link
          >
        </swiper-slide>
      </template>
    </swiper>
  </nav>
</template>

<script>
import { Swiper, SwiperSlide } from 'vue-awesome-swiper';
import './menu_horizontal.scss';

export default {
  name: 'MenuHorizontal',

  props: ['refs'],

  data() {
    return {
      route: 'index',
      navLinks: [
        {
          active: true,
          text: 'О проекте',
          tagetClass: 's-whom',
          href: 'about',
        },
        /* { active: true, text: 'Профессии' }, */
        {
          active: true,
          text: 'Партнеры',
          tagetClass: 's-partners',
          href: 'partners',
        },
      ],
      swiperOption: {
        slidesPerView: 'auto',
        spaceBetween: 24,
        breakpoints: {
          768: {
            spaceBetween: 40,
          },
        },
      },
    };
  },

  methods: {
    scrollToBlock(targetClass) {
      const sections = this.refs ? this.refs : [];
      sections.forEach((item) => {
        if (item.$el.classList && item.$el.classList.contains(targetClass)) {
          item.$el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    },
  },

  mounted() {
    this.route = `${this.$route.name}`;
  },

  components: {
    Swiper,
    SwiperSlide,
  },
};
</script>
