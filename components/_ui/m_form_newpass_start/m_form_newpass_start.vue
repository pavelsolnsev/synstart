<template>
  <div class="m-form-newpass-start">
    <m-form
      ref="form"
      :isVertical="true"
      title="Добро пожаловать"
      subtitle="Вам было отправлено письмо для обновления пароля"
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
        <a-input
          :class="{ 'm-form__input--green': formDataMessage }"
          :label="formDataMessage"
          class="m-form__input"
          placeholder="Почта"
          type="email"
          @input="validFormData"
          v-model="fieldsData.email"
        />
        <a-input
          :label="passwordMessage"
          :condition="passwordErorrFlag ? 'error' : 'base'"
          class="m-form__input"
          placeholder="Введите пароль"
          attrType="password"
          type="email"
          @input="validFormData"
          v-model="fieldsData.password"
        />
        <a-input
          class="m-form__input"
          :condition="passwordErorrFlag ? 'error' : 'base'"
          placeholder="Повторите пароль"
          type="email"
          attrType="password"
          @input="validFormData"
          v-model="fieldsData.password_confirmation"
        />
        <a-button
          class="m-form__button-login"
          label="Войти"
          bgColor="ghost-primary"
          size="large"
          @click="onFormBtnClick('login')"
        />
      </template>
    </m-form>
  </div>
</template>

<script>
import { MForm, AButton } from '@cwespb/synergyui';
import AInput from '~/components/_ui/a_input/a_input';
import resetPassword from '~/api/resetPassword';
import './m_form_newpass_start.scss';

export default {
  name: 'm-form-reg-start',
  props: ['title', 'subtitle', 'checkboxText', 'btnText', 'typeCtrl', 'typeBtn', 'checked'],
  data() {
    return {
      recoverySucces: false,
      fieldsData: {
        email: '',
        password: '',
        password_confirmation: '',
      },
      validFlag: false,
      passwordErorrFlag: false,
      passwordMessage: '',
      formDataMessage: '',
      emailCondition: 'base',
    };
  },
  components: {
    MForm,
    AInput,
    AButton,
  },
  computed: {
    token() {
      return this.$route.query?.token;
    },
  },
  methods: {
    async sendForm() {
      try {
        if (this.checkConfirmPasswords()) {
          const resp = await resetPassword(this.fieldsData);
          if (resp.status === true) this.formDataMessage = 'Пароль успешно изменен';
        }
      } catch (error) {
        this.passwordErorrFlag = true;
        this.passwordMessage = 'Пароль не изменен';
      }
    },
    checkConfirmPasswords() {
      const notSamePass = this.fieldsData.password !== this.fieldsData.password_confirmation;
      this.passwordErorrFlag = notSamePass;
      this.passwordMessage = notSamePass ? 'Пароли не совпадают' : '';
      return !notSamePass;
    },
    validFormData() {
      const dataForm = [
        { value: this.fieldsData.email, type: 'email' },
        { value: this.fieldsData.password },
        { value: this.fieldsData.password_confirmation },
      ];
      this.validFlag = this.$lander.valid(dataForm);
    },
    onFormBtnClick(flag) {
      this.$emit('formBtnClick', flag);
    },
  },
  mounted() {
    const { email, token } = this.$route.query;
    this.fieldsData.email = email;
    this.fieldsData.token = token;
  },
};
</script>
