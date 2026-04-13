<template>
  <a-popup-start class="a-popup-start--abort-test" :visible="isPopupFlag" @close="isPopupFlag = false">
    <div class="m-popup-abort-test">
      <h3 class="m-popup-abort-test__title">Вы&nbsp;уверены, что хотите прервать прохождение?</h3>
      <div class="m-popup-abort-test__description">Прогресс не&nbsp;сохранится, тест придётся проходить заново</div>
      <div class="m-popup-abort-test__row">
        <AButton label="Прервать" size="large" bgColor="custom" @click="abortTest" />
        <AButton
          class="a-button--cansel"
          label="Отмена"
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
import './m_popup_abort_test.scss';

export default {
  name: 's-popup',
  props: ['popupVisible'],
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
    abortTest() {
      this.$emit('abortTest');
    },
  },
};
</script>
