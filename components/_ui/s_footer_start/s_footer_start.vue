<!-- eslint-disable max-len -->
<template>
  <section class="s-footer">
    <div class="s-footer__row s-footer__row--top">
      <nuxt-link to="/" class="s-footer__top-logo" aria-label="linkLogoAlt">
        <!-- <img class="s-footer__logo-default" :src="linkLogo" :alt="linkLogoAlt" loading="lazy" /> -->
        <img
          class="s-footer__logo-mobile"
          src="@/assets/images/footer/a-logo-footer.svg"
          :alt="linkLogoAlt"
          loading="lazy"
        />
        <img
          class="s-footer__logo-desktop"
          src="@/assets/images/footer/a-logo-footer-full.svg"
          :alt="linkLogoAlt"
          loading="lazy"
        />
      </nuxt-link>

      <div class="s-footer__nav _mobile" v-if="this.$slots.nav">
        <slot name="nav"></slot>
      </div>

      <div v-if="socials.length" class="s-footer__socials-block">
        <p class="s-footer__socials-title a-font_m">{{ socialsTitle }}</p>
        <div class="s-footer__socials-list">
          <a
            v-for="social in socials"
            :key="social.id"
            :href="social.href"
            rel="noreferrer"
            target="_blank"
            class="s-footer__socials-link"
            :aria-label="`${
              social.icon === 'si-social-vk'
                ? 'Vkontakte'
                : social.icon === 'si-social-facebook'
                ? 'Facebook'
                : social.icon === 'si-social-youtube'
                ? 'Youtube'
                : social.icon === 'si-social-instagram'
                ? 'Instagram'
                : social.icon === 'si-social-whatsapp'
                ? 'Whatsapp'
                : ''
            }`"
          >
            <i :class="social.icon"></i>
          </a>
        </div>
        <a href="mailto:hello@university.example" class="s-footer__socials-mail">hello@university.example</a>
      </div>

      <div v-if="applications.length" class="s-footer__application-block">
        <p class="s-footer__application-title a-font_m">{{ applicationsTitle }}</p>
        <div class="s-footer__application-list">
          <nuxt-link
            to="application.link"
            v-for="application in applications"
            :key="application.id"
            rel="noreferrer"
            class="s-footer__application-link"
            target="_blank"
          >
            <img class="s-footer_application-img" :src="application.image" :alt="application.alt" loading="lazy" />
          </nuxt-link>
        </div>
      </div>
    </div>

    <div class="s-footer__nav _desktop" v-if="this.$slots.nav">
      <slot name="nav"></slot>
    </div>

    <div class="s-footer__row s-footer__row--middle" v-if="type == 'full'">
      <div class="s-footer__contacts">
        <div class="s-footer__adresses" v-if="adresses && adresses.items && adresses.items.length">
          <div class="s-footer__contacts-title a-font_m" v-html="adresses.title" v-if="adresses.title"></div>
          <div class="s-footer__adress" v-for="item in adresses.items" :key="item.id">
            <div class="s-footer__adress-metro a-font_l"><i class="si-mos-metro"></i>{{ item.metro }}</div>
            <div class="s-footer__adress-location a-font_l-m">{{ item.location }}</div>
          </div>
        </div>

        <div class="s-footer__schedules" v-if="schedules && schedules.items && schedules.items.length">
          <div class="s-footer__contacts-title a-font_m" v-html="schedules.title"></div>
          <div class="s-footer__schedule" v-for="item in schedules.items" :key="item.id">
            <div class="s-footer__schedule-day a-font_m">{{ item.day }}</div>
            <div class="s-footer__schedule-time a-font_l">{{ item.time }}</div>
          </div>
        </div>

        <template v-for="(point, index) in phones">
          <div
            v-if="point.items.length"
            class="s-footer__phones"
            :key="point.id"
            :class="`s-footer__phones--${index + 1}`"
          >
            <div class="s-footer__contacts-title a-font_m" v-if="point.title" v-html="point.title"></div>
            <a
              :href="`tel:${item.replace(/[^+\d]/g, '')}`"
              class="s-footer__phone a-font_l"
              v-for="item in point.items"
              :key="item.id"
            >
              <i class="si-phone-filled"></i>{{ item }}
            </a>
          </div>
        </template>

        <nuxt-link to="/" class="a-button__wrap">
          <AButton :label="buttonLabel" :bgColor="buttonBgColor" @click="onBtnClickHandler" />
        </nuxt-link>
      </div>

      <div class="s-footer__columns" v-if="categoryLinks && categoryLinks.length">
        <div class="s-footer__item" v-for="point in categoryLinks" :key="point.id">
          <div class="s-footer__item-title a-font_l" v-if="point.title" v-html="point.title"></div>
          <nuxt-link class="s-footer__item-link a-font_l" v-for="item in point.items" :key="item.id" :to="item.link">
            <div v-html="item.text"></div>
          </nuxt-link>
        </div>
      </div>
    </div>

    <div class="s-footer__row">
      <div class="s-footer__accord a-font_m">
        © <span>{{ year }}</span> Демо-проект (портфолио)
      </div>
      <a
        target="_blank"
        class="s-footer__accord s-footer__accord--policy a-font_m"
        rel="noreferrer"
        :href="policy.href"
        @click="privacyClickHanler"
        v-if="policy.text !== ''"
      >
        {{ policy.text }}
      </a>
      <a target="_blank" class="s-footer__accord a-font_m" rel="noreferrer" v-if="terms.text !== ''">
        {{ terms.text }}
      </a>
    </div>
  </section>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import './s_footer_start.scss';

export default {
  name: 'S-footer',

  data() {
    return {
      year: '',
    };
  },

  props: {
    socials: {
      type: Array,
    },
    applications: {
      type: Array,
    },
    linkLogo: {
      type: String,
    },
    linkLogoAlt: {
      type: String,
    },
    socialsTitle: {
      type: String,
    },
    applicationsTitle: {
      type: String,
    },
    terms: {
      type: Object,
    },
    policy: {
      type: Object,
    },
    adresses: {
      type: Object,
    },
    schedules: {
      type: Object,
    },
    phones: {
      type: Array,
    },
    categoryLinks: {
      type: Array,
    },
    buttonLabel: {
      type: String,
      default: 'Задать вопрос',
    },
    buttonBgColor: {
      type: String,
      default: 'ghost-primary',
    },
    type: {
      type: String,
    },
  },
  components: {
    AButton,
  },
  created() {
    const date = new Date();

    this.year = date.getFullYear();
  },

  methods: {
    onBtnClickHandler() {
      this.$emit('onBtnClick');
    },
    privacyClickHanler() {
      this.$emit('privacyClick');
    },
  },
};
</script>
