<template>
  <section
    class="s-account-professions"
    v-if="professions.length"
    :class="[{ flow: typeFlow }, { 'flow-column': typeFlow && isExpanded }]"
  >
    <div class="s-account-professions__txt-wrapper" :class="{ flow: !typeFlow }">
      <h2 class="s-account-professions__h2" v-html="title"></h2>
      <p class="s-account-professions__description" v-if="getDescription" v-html="getDescription"></p>
    </div>
    <div class="s-account-professions__row" v-if="!typeFlow || isExpanded">
      <div class="s-account-professions__cards">
        <template v-for="product in slicedCardList">
          <nuxt-link
            v-if="product.published"
            :key="product && product.id"
            :to="`/profession/${product && product.slug}`"
          >
            <MCardProfession :product="product" :industry="industry" />
          </nuxt-link>
        </template>
      </div>
    </div>

    <a-button
      v-if="hideButton && this.professions.length > 3"
      class="s-account-professions__btn"
      :label="getLabel"
      bgColor="ghost-primary"
      @click="isExpanded = !isExpanded"
    />
  </section>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import './s_account_professions.scss';

export default {
  name: 's_account_professions',
  components: {
    AButton,
  },
  props: {
    typeFlow: {
      type: Boolean,
    },
    title: {
      type: String,
      default: 'Профессии',
    },
    description: {
      type: String,
      default: `Мы&nbsp;уже начали подбирать тебе профессии.
      Возвращайся к&nbsp;нам после 10&nbsp;апреля 2022&nbsp;г.&nbsp;и&nbsp;сможешь узнать,
      какие из&nbsp;них подходят тебе лучше всего.`,
    },
    btnOpenText: {
      type: String,
      default: 'Все профессии индустрий',
    },
    btnCloseText: {
      type: String,
      default: 'Показать меньше',
    },
    professions: {
      type: Array,
      default() {
        return [];
      },
    },
    industry: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data: () => ({
    label: 'Все индустрии',
    visibleCards: 3,
    maxShowCards: 6,
    isExpanded: false,
    windowWidth: 0,
  }),
  methods: {
    getWindowWidth() {
      this.windowWidth = document.documentElement.clientWidth;
    },
  },
  mounted() {
    this.$nextTick(() => {
      window.addEventListener('resize', this.getWindowWidth);
    });
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.getWindowWidth);
  },

  computed: {
    slicedCardList() {
      if (this.typeFlow) {
        return this.isExpanded ? this.professions : this.professions.slice(0, 0);
      }
      return this.isExpanded ? this.professions : this.professions.slice(0, this.visibleCards);
    },
    getDescription() {
      if (this.typeFlow) {
        return this.isExpanded
          ? ''
          : `Мы сформируем рекомендации после прохождения первого теста.
          На данном этапе ты можешь только ознакомиться со списком всего, что у нас есть`;
      }
      return this.description;
    },
    hideButton() {
      return this.typeFlow ? this.typeFlow : !this.typeFlow;
    },
    getLabel() {
      return this.isExpanded ? this.btnCloseText : this.btnOpenText;
    },
  },
};
</script>
