<template>
  <div class="m-test-info s-test-padding">
    <div class="m-test-info__head" @click="rollBack">
      <AButton class="m-test-info__btn-back" size="medium" onlyIcon="rounded" iconType="si-chevron-left" />
      <h2 class="m-test-info__title a-start-font-h2">{{ info.name }}</h2>
    </div>
    <div class="m-test-info__items">
      <div class="m-test-info__item" v-for="(item, idx) in info.info_points" :key="item.id">
        <img :src="`icons/m-test-info/${idx + 1}.svg`" alt="icon" class="m-test-info__item-icon" />
        <div class="m-test-info__item-text a-start-font-md-s">{{ item.text }}</div>
      </div>
    </div>
    <div class="m-test-info__subtitle a-start-font-md" v-html="info.description"></div>
    <AButton
      class="m-test-info__btn-begin a-button-start-xl"
      size="medium"
      bgColor="accent"
      label="Начать"
      @click="startClickHandler"
    />
  </div>
</template>

<script>
import './m_test_info.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MTestInfo',
  props: ['info'],

  components: {
    AButton,
  },

  methods: {
    startClickHandler() {
      this.$emit('startClickHandler');
    },
    rollBack() {
      this.$emit('rollBack');
    },
  },
};
</script>
