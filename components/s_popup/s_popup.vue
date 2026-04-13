<template>
  <section class="s-popup">
    <a-popup-start :visible="isPopupFlag" @close="isPopupFlag = false">
      <MFormForgotPassStart
        :title="title"
        :subtitle="subtitle"
        :checkboxText="checkboxText"
        :btnText="btnText"
        :typeCtrl="typeCtrl"
        :typeBtn="typeBtn"
        :checked="true"
      />
    </a-popup-start>
  </section>
</template>

<script>
import APopupStart from '@/components/_ui/a_popup_start/a_popup_start';
import MFormForgotPassStart from '@/components/_ui/m_form_forgotpass_start/m_form_forgotpass_start';
import './s_popup.scss';

export default {
  name: 's-popup',
  props: ['popupVisible'],
  data() {
    return {
      flagFromCloseBtn: null,
      title: 'Регистрация',
      subtitle: 'Зарегистрируйся, чтобы мы смогли дать тебе максимально точные и полезные рекомендации',
      checkboxText: 'Нажимая на кнопку, вы соглашаетсь с политикой конфиденциальности и на получение рассылок',
      btnText: 'Записаться',
      typeCtrl: 'checkbox',
      typeBtn: 'checkbox',
      checked: true,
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
  components: {
    APopupStart,
    MFormForgotPassStart,
  },
};
</script>
