<template>
  <a-popup-start class="a-popup-start--user-professions" :visible="isPopupFlag" @close="isPopupFlag = false">
    <div class="m-popup-user-professions" v-if="professions">
      <h3 class="m-popup-professions__title">Подходящие профессии</h3>
      <div class="m-popup-professions__description">{{ description }}</div>
      <template v-for="product in professions">
        <nuxt-link
          class="m-popup-professions__link"
          v-if="product.published"
          :key="product && product.id"
          :to="`/profession/${product && product.slug}`"
        >
          <m-card
            :title="product && product.name"
            :presenter="(product && product.industry) || (industry && industry.name)"
            bottomText="Учебное заведение (демо)"
            iconSrc="/images/uploads/brand-logo.svg"
            type="vebinar"
          />
        </nuxt-link>
      </template>
    </div>
  </a-popup-start>
</template>

<script>
import { MCard } from '@cwespb/synergyui';
import APopupStart from '@/components/_ui/a_popup_start/a_popup_start';
import './m_popup_user_professions.scss';

export default {
  name: 's-popup',
  props: ['popupVisible', 'professions'],
  components: {
    APopupStart,
    MCard,
  },
  data() {
    return {
      description: '',
    };
  },
  computed: {
    isPopupFlag: {
      get() {
        return this.popupVisible;
      },
      set(value) {
        this.$emit('closePopup', value);
      },
    },
  },
  watch: {
    professions() {
      this.description = !this.professions?.length
        ? 'К сожалению нет подходящих профессий по результатам пройденных тестов!'
        : 'По итогам пройденного теста тебе могут подойти эти профессии';
    },
  },
};
</script>
