<template>
  <section class="s-popup-auth">
    <a-popup-start
      :class="{ 'after-registration': currenForm === 'after' }"
      :visible="isPopupFlag"
      @close="isPopupFlag = false"
    >
      <MFormRegStart
        v-if="currenForm === 'reg'"
        :title="title"
        :subtitle="subtitle"
        :checkboxText="checkboxText"
        :btnText="'Отправить'"
        :typeCtrl="typeCtrl"
        :typeBtn="typeBtn"
        :checked="true"
        @onSendRegForm="sendRouteParams"
        @formBtnClick="togglePopupStep"
        @showAfterRegistrationPopup="showAfterRegistrationPopup"
      />
      <MFormLoginStart
        v-if="currenForm === 'login'"
        :title="title"
        :subtitle="subtitle"
        :checkboxText="checkboxText"
        :btnText="btnText"
        :typeCtrl="typeCtrl"
        :typeBtn="typeBtn"
        :checked="true"
        @formBtnClick="togglePopupStep"
      />
      <MFormForgotPassStart
        v-if="currenForm === 'recovery'"
        :title="title"
        :subtitle="subtitle"
        :checkboxText="checkboxText"
        :btnText="btnText"
        :typeCtrl="typeCtrl"
        :typeBtn="typeBtn"
        :checked="true"
        @formBtnClick="togglePopupStep"
      />
      <MFormNewPassStart
        v-if="currenForm === 'newpass'"
        :title="title"
        :subtitle="subtitle"
        :checkboxText="checkboxText"
        :btnText="btnText"
        :typeCtrl="typeCtrl"
        :typeBtn="typeBtn"
        :checked="true"
        @formBtnClick="togglePopupStep"
      />
      <MAfterRegistration
        class="s-popup-auth__after"
        v-if="currenForm === 'after'"
        :email="email"
        @showLoginStepPopup="showLoginStepPopup"
      />
    </a-popup-start>
  </section>
</template>

<script>
import APopupStart from '@/components/_ui/a_popup_start/a_popup_start';
import MFormRegStart from '@/components/_ui/m_form_reg_start/m_form_reg_start';
import MFormLoginStart from '@/components/_ui/m_form_login_start/m_form_login_start';
import MFormForgotPassStart from '@/components/_ui/m_form_forgotpass_start/m_form_forgotpass_start';
import MFormNewPassStart from '@/components/_ui/m_form_newpass_start/m_form_newpass_start';
import MAfterRegistration from '~/components/_ui/m_after_registration/m_after_registration';
import './s_popup_auth.scss';

export default {
  name: 's-popup-auth',
  props: ['popupVisible', 'afterQuiz', 'afterQuizEmail'],
  data() {
    return {
      formName: false,
      flagFromCloseBtn: null,
      title: 'Регистрация',
      subtitle: 'Зарегистрируйся, чтобы мы смогли дать тебе максимально точные и полезные рекомендации',
      checkboxText: `Согласен на обработку персональных данных, получение рассылок,
      а также c <a href="/convention"> политикой конфиденциальности</a>`,
      btnText: 'Записаться',
      typeCtrl: 'checkbox',
      typeBtn: 'checkbox',
      currenForm: 'reg',
      email: '',
    };
  },
  components: {
    MAfterRegistration,
    APopupStart,
    MFormRegStart,
    MFormForgotPassStart,
    MFormNewPassStart,
    MFormLoginStart,
  },
  methods: {
    togglePopupStep(formType) {
      this.currenForm = formType;
    },
    sendRouteParams(formName) {
      this.formName = formName;
      this.$router.push({
        name: 'account',
        params: {
          formName: this.formName,
        },
      });
    },
    showAfterRegistrationPopup(email) {
      this.email = email;
      this.currenForm = 'after';
    },
    showLoginStepPopup() {
      this.currenForm = 'login';
    },
  },
  computed: {
    isPopupFlag: {
      get() {
        return this.popupVisible;
      },
      set(value) {
        this.$emit('closePopup', value);
        if (this.currenForm === 'after' || this.currenForm === 'recovery') {
          this.currenForm = 'reg';
        }
      },
    },
    isAfterQuiz: {
      get() {
        return this.afterQuiz;
      },
    },
  },
  watch: {
    afterQuiz: {
      handler() {
        if (this.afterQuiz) {
          this.currenForm = 'after';
        }
      },
      deep: true,
    },
    afterQuizEmail: {
      handler() {
        this.email = this.afterQuizEmail;
      },
      deep: true,
    },
  },
  mounted() {
    if (this.$route.query.form === 'reset' && 'token' in this.$route.query) {
      this.currenForm = 'newpass';
    }
  },
};
</script>
