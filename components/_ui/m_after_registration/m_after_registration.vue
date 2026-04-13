<template>
  <div class="m-after-registration">
    <h2 class="m-after-registration__title">Готово!</h2>
    <p class="m-after-registration__description">
      Мы&nbsp;отправили тебе письмо на&nbsp;почту <span class="email">{{ email }}</span> с&nbsp;данными, необходимыми
      для входа в&nbsp;личный кабинет.
    </p>
    <span class="m-after-registration__alert">Не забудь так же проверить папку спам!</span>
    <img class="m-after-registration__image" src="~/assets/images/after-registration.png" alt="after-registration" />
    <AButton
      class="m-after-registration__button"
      label="Окей"
      bgColor="accent"
      size="large"
      @click="showLoginStepPopup"
    />
  </div>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import './m_after_registration.scss';

export default {
  name: 'm-after-registration',

  components: {
    AButton,
  },

  props: {
    email: {
      type: String,
      default: '',
    },
  },

  methods: {
    showLoginStepPopup() {
      this.$emit('showLoginStepPopup');
    },
  },
};
</script>
