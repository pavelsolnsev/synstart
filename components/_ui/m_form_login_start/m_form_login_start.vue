<template>
  <div class="m-form-login-start">
    <m-form
      ref="form-login"
      :isVertical="true"
      :title="'Вход'"
      :checkboxText="checkboxText"
      :btnText="'Войти'"
      :typeCtrl="typeCtrl"
      :typeBtn="typeBtn"
      :checked="checked"
      :submitDisabled="!validFlag"
      @submit-disabled="validFlag = $event"
      @click="sendForm"
    >
      <template v-slot:inputs>
        <a-input
          :label="loginFlag ? '' : 'Неверная почта или пароль'"
          :labelIcon="loginFlag ? '' : 'si-info'"
          :condition="loginFlag ? 'base' : 'error'"
          class="m-form__input"
          placeholder="Почта"
          type="email"
          @input="validFormData()"
          v-model="fieldsData.email"
        />
        <a-input
          :condition="loginFlag ? 'base' : 'error'"
          class="m-form__input"
          placeholder="Пароль"
          attrType="password"
          @input="validFormData()"
          v-model="fieldsData.password"
        />
        <span class="m-form__info-or" v-if="infoOr">или</span>
        <a-button
          class="m-form__recovery-link"
          label="Не помню пароль"
          bgColor="none"
          size="small"
          @click="onFormBtnClick('recovery')"
        />
        <a-button
          class="m-form__button-reg"
          label="Регистрация"
          bgColor="ghost-primary"
          size="large"
          @click="onFormBtnClick('reg')"
        />
      </template>
    </m-form>
  </div>
</template>

<script>
import { AButton, MForm } from '@cwespb/synergyui';
import AInput from '~/components/_ui/a_input/a_input';
import './m_form_login_start.scss';

export default {
  name: 'm-form-login-start',
  props: ['title', 'subtitle', 'checkboxText', 'btnText', 'typeCtrl', 'typeBtn', 'checked'],
  data() {
    return {
      fieldsData: {
        email: '',
        password: '',
      },
      validFlag: true,
      loginFlag: true,
      infoOr: true,
    };
  },
  mounted() {
    this.$emit('form-login', this.$refs.form);

    const loadDataForm = this.$lander.storage.load('form-login');
    const loadData = { email: loadDataForm?.email };
    if (loadDataForm) this.fieldsData = loadData;

    this.validFormData();
  },
  methods: {
    async sendForm() {
      // this.$auth
      //   .loginWith('laravelJWT', {
      //     data: this.fieldsData,
      //   })
      //   .then((response) => {
      //     if (response.success !== false && response.data.token !== undefined) {
      //       this.$auth.setUserToken(response.data.token);
      //       this.loginFlag = true;
      //       /* window.location.reload(); */
      //       if (response.data.data.role === 'admin') window.location.replace('/admin');
      //       if (response.data.data.role === 'student') window.location.replace('/account');
      //     } else {
      //       this.loginFlag = false;
      //     }
      //   })
      //   .catch(() => {
      //     this.loginFlag = false;
      //   });
      await this.$axios
        .post('auth/login', this.fieldsData)
        .then((response) => {
          // if (response.success !== false && response.data.token !== undefined) {
          this.$store.commit('auth/SET_PAYLOAD', { access_token: response.data.token });
          this.loginFlag = true;
          /* window.location.reload(); */
          if (response.data.data.role === 'admin') this.$router.push('/admin');
          if (response.data.data.role === 'student') this.$router.push('/account');
        })
        .catch((e) => {
          console.error('ERROR', e);
          this.loginFlag = false;
        });
    },
    validFormData() {
      const dataForm = [{ value: this.fieldsData?.email, type: 'email' }, { value: this.fieldsData?.password }];
      this.validFlag = this.$lander.valid(dataForm);
      this.$lander.storage.save('form-login', this.fieldsData);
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
