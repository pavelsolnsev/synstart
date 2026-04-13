<template>
  <div class="m-card-vebinar__info">
    <div class="m-card-vebinar__stickers"></div>
    <h3 class="m-card-vebinar__title a-font_xl">{{ product.name }}</h3>
    <h4 class="m-card-vebinar__presenter a-font_m">{{ industry.name }}</h4>
    <div class="m-card-vebinar__bottom">
      <div class="a-note" v-if="product.logoImageURL !== null">
        <div class="a-note__img-wrapper">
          <img :src="product.logoImageURL" alt="icon" class="a-note__img" />
        </div>
      </div>
      <!-- <div class="a-note" v-else>
        <div class="a-note__img-wrapper">
          <img src="/images/uploads/brand-logo.svg" alt="icon" class="a-note__img" />
        </div>
        <span class="a-note__text a-font_m">Учебное заведение (демо)</span>
      </div> -->
      <i class="m-card-vebinar__bottom-icon si-heart"></i>
    </div>
  </div>
</template>

<script>
import './m_card_profession.scss';

export default {
  props: {
    industry: {
      type: Object,
    },
    product: {
      type: Object,
    },
  },
};
</script>
