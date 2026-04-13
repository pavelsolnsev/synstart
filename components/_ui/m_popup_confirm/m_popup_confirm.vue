<template>
  <a-popup-start class="a-popup-start--confirm" :visible="isPopupFlag" @close="isPopupFlag = false">
    <div class="m-popup-confirm">
      <h3 class="m-popup-confirm__title" v-if="title" v-html="title"></h3>
      <div class="m-popup-confirm__description" v-if="subtitle" v-html="subtitle"></div>
      <div class="m-popup-confirm__row">
        <AButton label="Да" size="large" bgColor="accent" @click="yes" />
        <AButton
          class="a-button--cansel"
          label="Нет"
          size="large"
          bgColor="ghost-primary"
          @click="isPopupFlag = false"
        />
      </div>
    </div>
  </a-popup-start>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import APopupStart from '@/components/_ui/a_popup_start/a_popup_start';
import './m_popup_confirm.scss';

export default {
  name: 's-popup',
  props: ['popupVisible', 'title', 'subtitle'],
  components: {
    APopupStart,
    AButton,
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
  methods: {
    yes() {
      this.$emit('yes');
    },
  },
};
</script>
