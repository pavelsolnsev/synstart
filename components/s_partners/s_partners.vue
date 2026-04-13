<template>
  <section class="s-partners" v-if="publishedCompanyList.length">
    <h2 class="s-partners__title s-title" v-html="title"></h2>
    <!-- <swiper class="s-partners__items" :options="swiperOption">
        <swiper-slide class="s-partners__item" v-for="(company, idx) in publishedCompanyList" :key="idx"> -->
    <div class="s-partners__block">
      <div class="s-partners__item" v-for="(company, idx) in publishedCompanyList" :key="idx">
        <a v-if="company.site" :href="company.site" target="_blank">
          <a-logo type="standart" class="s-partners__item-logo" :link="`${baseURL}/${company.logo_url}`" />
        </a>
        <a-logo v-else type="standart" class="s-partners__item-logo" :link="`${baseURL}/${company.logo_url}`" />
      </div>
    </div>
    <!-- </swiper-slide>
      </swiper> -->
  </section>
</template>

<script>
import { ALogo } from '@cwespb/synergyui';
// import { Swiper, SwiperSlide } from 'vue-awesome-swiper';
import './s_partners.scss';
import getPartnersList from '~/api/getPartnersList';

export default {
  name: 'SPartners',

  components: {
    ALogo,
    // Swiper,
    // SwiperSlide,
  },

  data() {
    return {
      swiperOption: {
        slidesPerView: 'auto',
        spaceBetween: 8,
        resistance: true,
        resistanceRatio: 0,
        breakpoints: {
          1199: {
            spaceBetween: 16,
          },
          767: {
            spaceBetween: 12,
          },
        },
      },
      baseURL: process.env.baseUrlSys3,
      title: 'Партнеры',
      // eslint-disable-next-line max-len
      companyList: [],
    };
  },

  methods: {
    async updatePartnersList() {
      try {
        const response = await getPartnersList();
        this.companyList = response.data;
      } catch (error) {
        console.log(error);
      }
    },
  },
  computed: {
    publishedCompanyList() {
      return this.companyList.filter((company) => Boolean(company.published));
    },
  },
  mounted() {
    this.updatePartnersList();
  },
};
</script>
