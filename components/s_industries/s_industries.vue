<template>
  <section class="s-industries">
    <div class="s-industries__head s-padding">
      <MComeBack />
      <h1 class="s-industries__title">Направления</h1>
    </div>
    <div class="s-industries__figures s-padding">
      <!-- <template v-if="isMobile">
        <a
          class="figure"
          v-for="industry in cardsList"
          :key="industry.id"
          :style="`order: ${industriesFigures[industry.slug] && industriesFigures[industry.slug].order}`"
          v-html="industriesFigures[industry.slug] && industriesFigures[industry.slug].html"
          @click="figureClickHandler(`/industry/${industry.slug}`)"
        ></a>
      </template>

      <svg v-else class="s-industries__canvas" :viewBox="getViewBox" fill="none" xmlns="http://www.w3.org/2000/svg">
        <template v-for="industry in cardsList">
          <a
            class="industry-icon"
            :class="`${isExpired ? 'figure' : ''} ${
              industriesFigures[industry.slug] && industriesFigures[industry.slug].class
            }`"
            :key="industry.id"
            v-html="industriesFigures[industry.slug] && industriesFigures[industry.slug].html"
            @click="figureClickHandler(`/industry/${industry.slug}`)"
          ></a>
        </template>
      </svg> -->
      <a
        class="figure"
        v-for="industry in cardsList"
        :key="industry.id"
        :class="`${isExpired ? 'figure' : ''} ${
          industriesFigures[industry.slug] && industriesFigures[industry.slug].class
        }`"
        :style="`order: ${
          industriesFigures[industry.slug]
          // && industriesFigures[industry.slug].order
        }`"
        @click="figureClickHandler(`/industry/${industry.slug}`)"
      >
        <div class="figure__top">
          <h2 class="figure__title">{{ industry.name }}</h2>
          <div class="figure__decoration">
            <img :src="industry.icon" :alt="industry.name" />
          </div>
        </div>
        <div class="figure__description" v-html="industry.description"></div>
        <div class="figure__btn">Подробнее</div>
      </a>
    </div>
  </section>
</template>

<script>
import './s_industries.scss';
import getDirectoryIndustrial from '~/api/directoryIndustrial';
import industriesFiguresDesktop from '~/assets/js/industries-figures';
import industriesFiguresTablet from '~/assets/js/industries-figures-tablet';
import industriesFiguresMobile from '~/assets/js/industries-figures-mobile';

export default {
  name: 's_account_industry_about',

  data() {
    return {
      cardsList: [],
      industriesFigures: null,
      isExpired: true,
      isMobile: null,
      isTablet: null,
      windowWidth: null,
      mobileBreakPoint: 576,
      tabletBreakPoint: 992,
      industriesFiguresDesktop,
      industriesFiguresTablet,
      industriesFiguresMobile,
    };
  },

  props: {
    industry: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  watch: {
    windowWidth() {
      this.isMobile = this.windowWidth < this.mobileBreakPoint;
      this.isTablet = this.windowWidth >= this.mobileBreakPoint && this.windowWidth < this.tabletBreakPoint;

      if (this.windowWidth >= this.tabletBreakPoint) {
        this.industriesFigures = this.industriesFiguresDesktop;
      }
      if (this.isTablet) {
        this.industriesFigures = this.industriesFiguresTablet;
      }
      if (this.isMobile) {
        this.industriesFigures = this.industriesFiguresMobile;
        this.setObserve();
      }
    },
  },
  methods: {
    figureClickHandler(path) {
      this.$router.push(path);
    },
    handleResize() {
      this.windowWidth = window.innerWidth;
    },
    hasExpired() {
      const dateTime = JSON.parse(localStorage.getItem('industry-animate'));
      const obj = { timestamp: new Date().getTime() + 1000 * 60 * 24 };

      if (dateTime) {
        this.isExpired = dateTime?.timestamp < Date.now();
      } else {
        localStorage.setItem('industry-animate', JSON.stringify(obj));
      }

      if (this.isExpired) localStorage.setItem('industry-animate', JSON.stringify(obj));
    },
    setObserve() {
      this.$nextTick(() => {
        const links = document.querySelectorAll('.figure');
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(({ isIntersecting, target }) => {
            if (isIntersecting) target.classList.add('active');
          });
        });
        links.forEach((a) => observer.observe(a));
      });
    },
  },
  computed: {
    getViewBox() {
      if (this.isTablet) return '0 0 768 800';

      return '0 0 1300 780';
    },
  },

  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
  },
  async mounted() {
    this.cardsList = await getDirectoryIndustrial('');
    this.cardsList.sort((a, b) => b.rating - a.rating);
    window.addEventListener('resize', this.handleResize);
    this.handleResize();
    this.hasExpired();
    this.industriesFigures = this.industriesFiguresDesktop;

    // console.log(this.cardsList);
    if (this.isMobile) {
      this.setObserve();
    }
  },
};
</script>
