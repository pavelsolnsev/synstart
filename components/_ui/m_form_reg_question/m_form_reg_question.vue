<template>
  <div class="m-form-reg-start">
    <m-form
      ref="form"
      :isVertical="true"
      :title="title"
      :subtitle="subtitle"
      :checkboxText="checkboxText"
      :btnText="btnText"
      :typeCtrl="typeCtrl"
      :typeBtn="typeBtn"
      :checked="checked"
      :submitDisabled="!validFlag"
      @submit-disabled="validFlag = $event"
      @click="sendForm"
    >
      <template v-slot:inputs>
        <span v-if="errorMessage" class="m-form__code-error">Попробуйте повторить регистрацию позже</span>
        <a-input
          class="m-form__input"
          placeholder="Имя"
          type="text"
          ref="name"
          @input="validFormData"
          v-model="fieldsData.name"
          @focus="focus('name')"
        />
        <vue-tel-input
          placeholder="Телефон"
          type="phone"
          ref="tel"
          @focus="focus('tel')"
          v-bind="vueTelOpts"
          @input="validatePhone"
          @change="validFormData"
          v-model="fieldsData.phone"
        >
        </vue-tel-input>
        <a-input
          :label="emailErrorMessage"
          :labelIcon="emailErrorMessage ? 'si-info' : ''"
          :condition="emailErrorMessage ? 'error' : 'base'"
          class="m-form__input"
          placeholder="Почта"
          type="email"
          ref="email"
          @focus="focus('email')"
          @input="validFormData"
          v-model="fieldsData.email"
        />
        <span class="m-form__info-or" v-if="infoOr">или</span>
        <a-button
          class="m-form__button-login"
          label="Войти"
          bgColor="ghost-primary"
          size="large"
          @click="onFormBtnClick('login')"
        />
      </template>
    </m-form>
    <MConfirmByPhone
      :initCall="initCall"
      :phone="fieldsData.phone"
      @success="successConfirmationCode"
      @checkConfirmFail="initCall = false"
      @getCodeFail="errorMessage = $event"
    />
  </div>
</template>

<script>
import { VueTelInput } from 'vue-tel-input';
import { AButton, MForm } from '@cwespb/synergyui';
import AInput from '~/components/_ui/a_input/a_input';
import uniqueUserData from '~/api/uniqueUserData';
import register from '~/api/register';
import './m_form_reg_question.scss';

export default {
  name: 'm-form-reg-question',
  props: ['title', 'subtitle', 'checkboxText', 'btnText', 'typeCtrl', 'typeBtn', 'checked'],
  components: {
    MForm,
    AInput,
    AButton,
    VueTelInput,
  },
  data() {
    return {
      fieldsData: {
        name: '',
        phone: '',
        email: '',
        password: '',
        with_test: false,
      },
      vueTelOpts: {
        mode: 'international',
        preferredCountries: ['RU', 'US'],
        wrapperClasses: '',
        inputClasses: '',
        autoFormat: true,
        inputOptions: {
          showDialCode: false,
          placeholder: 'Телефон',
          maxlength: 14,
        },
      },
      maxPhoneLength: 16,
      localRuPhoneLength: 11,
      validFlag: false,
      emailErrorMessage: '',
      validPhone: false,
      infoOr: true,
      initCall: false,
      errorMessage: false,
    };
  },
  methods: {
    focus(e) {
      const element = this.$refs[e].$el;
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    },
    async sendForm() {
      const htmlWrapper = document.querySelector('html');
      htmlWrapper.style.overflowY = this.isOpen ? 'hidden' : 'visible';
      this.errorMessage = false;

      this.initCall = await this.checkUniqueUserData();
    },
    async checkUniqueUserData() {
      try {
        await uniqueUserData({ email: this.fieldsData?.email });
        this.emailErrorMessage = '';
        return true;
      } catch (err) {
        const error = err.response?.data?.errors;
        const emailMessage = error.email && error.email[0];
        this.emailErrorMessage = emailMessage || '';
        return false;
      }
    },
    async successConfirmationCode() {
      this.sendFormToLander(this.fieldsData);
      this.initCall = false;
      try {
        await register(this.fieldsData);
        /* this.sendFormToLander(this.fieldsData); */
        localStorage.setItem('mainQuizPage', 'main');
        this.$emit('showAfterRegistrationPopup', this.fieldsData.email);
        // this.$store.commit('auth/SET_PAYLOAD', { access_token: resp.token });
        // if (resp.data.role === 'admin') window.location.replace('/admin');
        // if (resp.data.role === 'student') window.location.replace('/account');
      } catch (err) {
        const error = err.response?.data?.errors;
        const emailMessage = error?.email && error?.email[0];
        this.emailErrorMessage = emailMessage || '';
      }
    },
    sendFormToLander(user) {
      const utms = JSON.parse(localStorage.getItem('utms'));
      // utms.utm_medium = `школа/колледж - ${user?.school} | класс/курс - ${user?.grade}`;
      const requestData = {
        name: user?.name,
        phone: user?.phone,
        email: user?.email,
        // 'comments[школа/колледж]': user?.school,
        // 'comments[класс/курс]': user?.grade,
        // 'comments[город]': user?.city,
        mergelead: `name_${user?.name}_email_${user?.email}`,
        url_location: this.buildUrlByUtms(utms),
      };

      this.$lander.send(requestData).then(() => {});
    },
    buildUrlByUtms(queryParams) {
      let params = '';
      const rapamsList = Object.keys(queryParams).filter((parameter) => queryParams[parameter]);
      const url = `${window.location.href.split('?')[0]}${rapamsList.length ? '?' : ''}`;
      rapamsList.forEach((key, i) => {
        const isLastItem = rapamsList.length - 1 !== i ? '&' : '';
        if (queryParams[key]) params = `${params}${key}=${queryParams[key]}${isLastItem}`;
      });

      return `${url}${params}`;
    },
    validatePhone(phone, { valid, number }) {
      const telOpts = this.vueTelOpts;
      const inputOpts = telOpts.inputOptions;
      const isLocalCode = phone[0] === '8';

      inputOpts.maxlength = this.maxPhoneLength;
      telOpts.autoFormat = !isLocalCode;

      this.validPhone = valid && isLocalCode ? phone.length === this.localRuPhoneLength : valid;

      if (valid) {
        telOpts.mode = isLocalCode ? 'auto' : 'international';
        inputOpts.maxlength = isLocalCode ? this.localRuPhoneLength : number.length;
      }

      this.validFormData();
    },
    validFormData() {
      const dataForm = [{ value: this.fieldsData?.name }, { value: this.fieldsData?.email, type: 'email' }];

      this.validFlag = this.$lander.valid(dataForm) && this.validPhone;

      this.$lander.storage.save('form-reg', this.fieldsData);
    },
    onFormBtnClick(flag) {
      this.$emit('formBtnClick', flag);
    },
  },
  mounted() {
    this.$emit('form-reg', this.$refs.form);

    const loadDataForm = this.$lander.storage.load('form-reg');
    const loadData = {
      name: loadDataForm?.name,
      phone: loadDataForm?.phone,
      email: loadDataForm?.email,
    };
    if (loadDataForm) this.fieldsData = { ...this.fieldsData, ...loadData };
    this.validFormData();
  },
};
</script>
