<template>
  <section class="s-account-industry" :class="[{ flow: typeFlow }, { 'flow-column': typeFlow && isExpanded }]">
    <div id="s-account-industry__txt-wrapper" class="s-account-industry__txt-wrapper" :class="{ flow: !typeFlow }">
      <h2 class="s-account-industry__h2">Направления</h2>
      <AStartNote
        v-if="noteData && noteData.show"
        :class="['s-account-industry__note', { active: noteData.animate }]"
        text="Внутри карточек — видеоролики про направления"
        @closeNote="closeNote"
      />
      <p class="s-account-industry__description" v-if="getDescription">{{ getDescription }}</p>
    </div>
    <div class="s-account-industry__cards" v-if="!typeFlow || isExpanded">
      <nuxt-link
        v-for="(product, index) in slicedCardList"
        :to="`/industry/${product.slug}`"
        class="s-account-industry__wrapper"
        :key="index"
      >
        <!-- <m-card-industry :title="product.name" :iconClasses="`${product.icon}`" /> -->
        <m-card-direction :title="product.name" :description="product.description" :iconClasses="`${product.icon}`" />
      </nuxt-link>
    </div>

    <!-- <nuxt-link to="/industry">
      <a-button v-if="hideButton" class="s-account-industry__btn" :label="getLabel" bgColor="ghost-primary" />
    </nuxt-link> -->
    <a-button
      v-if="hideButton"
      class="s-account-industry__btn"
      :label="getLabel"
      bgColor="ghost-primary"
      @click="isExpanded = !isExpanded"
    />
  </section>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
// import MCardIndustry from '~/components/_ui/m_card_industry/m_card_industry';
import MCardDirection from '~/components/_ui/m_card_direction/m_card_direction';
import AStartNote from '~/components/_ui/a_start_note/a_start_note';
import './s_account_industry.scss';

export default {
  name: 's_account_industry',
  components: {
    // MCardIndustry,
    MCardDirection,
    AButton,
    AStartNote,
  },
  data: () => ({
    typeFlow: false,
    noteData: null,
    title: '',
    description: '',
    label: 'Все направления',
    visibleCards: 3,
    maxShowCards: 15,
    industryInfo: true,
    isExpanded: false,
    windowWidth: 0,
  }),
  props: {
    cardsList: {
      type: Array,
      default() {
        return [];
      },
    },
    subtitle: {
      type: String,
      default: '',
    },
  },
  methods: {
    getWindowWidth() {
      this.windowWidth = document.documentElement.clientWidth;
    },
    noteElemObserve([{ isIntersecting }]) {
      if (isIntersecting) {
        this.noteData.animate = true;
        localStorage.setItem('s-account-industry-note', JSON.stringify(this.noteData));
      }
    },
    setObserve() {
      const target = document.querySelector('#s-account-industry__txt-wrapper');
      const observer = new IntersectionObserver(this.noteElemObserve);
      observer.observe(target);
    },
    closeNote() {
      this.noteData.show = false;
      localStorage.setItem('s-account-industry-note', JSON.stringify(this.noteData));
    },
  },
  mounted() {
    const noteDataFromStorage = JSON.parse(localStorage.getItem('s-account-industry-note'));
    this.noteData = noteDataFromStorage || { animate: false, show: true };
    this.$nextTick(() => {
      window.addEventListener('resize', this.getWindowWidth);
    });
    this.typeFlow = this.$route.params.enterType;
    this.setObserve();
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.getWindowWidth);
  },

  computed: {
    slicedCardList() {
      if (this.typeFlow) {
        return this.isExpanded ? this.cardsList.slice(0, this.maxShowCards) : this.cardsList.slice(0, 0);
      }
      return this.isExpanded ? this.cardsList.slice(0, this.maxShowCards) : this.cardsList.slice(0, this.visibleCards);
    },
    getDescription() {
      if (this.typeFlow) {
        return this.isExpanded
          ? ''
          : `Мы сформируем рекомендации после прохождения первого теста.
          На данном этапе ты можешь только ознакомиться со списком всего, что у нас есть`;
      }

      return this.subtitle;
    },
    hideButton() {
      return this.typeFlow ? this.typeFlow && !this.isExpanded : !this.typeFlow;
    },
    getLabel() {
      return this.isExpanded ? 'Показать 3 рекомендуемых' : 'Все направления';
    },
  },
};
</script>
