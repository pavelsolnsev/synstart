<template>
  <div class="m-form-forgotpass-start">
    <m-form
      ref="form"
      :isVertical="true"
      :title="recoverySucces ? 'Готово!' : 'Восстановление пароля'"
      :subtitle="recoverySucces ? 'Мы отправили на твою почту инструкцию по восстановлению пароля' : ''"
      :class="recoverySucces ? 'm-form--recoverySucces' : 'm-form--vertical'"
      :checkboxText="checkboxText"
      btnText="Отправить"
      :typeCtrl="typeCtrl"
      :typeBtn="typeBtn"
      :checked="checked"
      :submitDisabled="!validFlag"
      @submit-disabled="validFlag = $event"
      @click="sendForm"
    >
      <template v-slot:inputs>
        <template v-if="recoverySucces">
          <a-button
            class="m-form__succes-button-login"
            label="Войти"
            bgColor="accent"
            size="large"
            @click="onFormBtnClick('login')"
          />
          <a-button
            class="m-form__button-reg"
            label="Регистрация"
            bgColor="ghost-primary"
            size="large"
            @click="onFormBtnClick('reg')"
          />
        </template>
        <template v-else>
          <a-input
            class="m-form__input"
            :class="{ 'm-form__input--green': formDataMessage }"
            :label="formDataMessage"
            :condition="emailCondition"
            placeholder="Почта"
            type="email"
            @input="validFormData"
            v-model="email"
          />
          <a-button
            class="m-form__succes-button-reg"
            label="Регистрация"
            bgColor="ghost-primary"
            size="large"
            @click="onFormBtnClick('reg')"
          />
        </template>
      </template>
    </m-form>
  </div>
</template>

<script>
import { AButton, MForm } from '@cwespb/synergyui';
import AInput from '~/components/_ui/a_input/a_input';
import forgotPassword from '~/api/forgotPassword';
import './m_form_forgotpass_start.scss';

export default {
  name: 'm-form-reg-start',
  props: ['title', 'subtitle', 'checkboxText', 'btnText', 'typeCtrl', 'typeBtn', 'checked'],
  data() {
    return {
      recoverySucces: false,
      email: '',
      validFlag: false,
      formDataMessage: '',
      emailCondition: 'base',
    };
  },
  methods: {
    async sendForm() {
      const requestData = { email: this.email };
      try {
        const resp = await forgotPassword(requestData);
        const email = resp.data?.email;
        if (email) {
          this.formDataMessage = 'Письмо с паролью отправлено вам на почту';
          this.emailCondition = 'base';
        }
      } catch (error) {
        const isEmailError = error.response?.data?.errors.email?.length;
        const { errors } = error.response?.data;
        this.formDataMessage = isEmailError ? errors.email[0] : '';
        this.emailCondition = isEmailError ? 'error' : 'base';
      }
    },
    validFormData() {
      const dataForm = [{ value: this.email, type: 'email' }];
      this.validFlag = this.$lander.valid(dataForm);
    },
    onFormBtnClick(flag) {
      this.$emit('formBtnClick', flag);
    },
  },
  components: {
    MForm,
    AInput,
    AButton,
  },
};
</script>
