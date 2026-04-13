<template>
  <section class="s-how">
    <div class="s-how__img s-how__img--main">
      <img src="~/assets/images/s-how/girl.png" alt="" />
    </div>
    <div class="s-how__wrapper">
      <div class="l-default">
        <div class="s-how__imgs">
          <div class="s-how__img s-how__img--back">
            <img src="~/assets/images/s-how/back.png" alt="" />
          </div>
        </div>
        <div class="s-how__info">
          <h2 class="s-how__title a-font_h3">{{ title }}</h2>
          <div class="s-how__list">
            <a-listElement
              v-for="(itemList, id) in items"
              :key="id"
              type="numbered"
              :number="id + 1"
              :label="itemList.text"
            ></a-listElement>
          </div>
          <a-button label="Попробуй, это бесплатно" bgColor="accent" @click="popupVisible = true"></a-button>
        </div>
      </div>
    </div>
    <a-popup-start :visible="isPopupFlag" @close="popupVisible = false">
      <MFormRegStart
        v-if="currenForm == 'reg'"
        :title="formTitle"
        :subtitle="formSubtitle"
        :checkboxText="checkboxText"
        :btnText="'Зарегистрироваться'"
        :typeCtrl="typeCtrl"
        :typeBtn="typeBtn"
        :checked="true"
        @onSendRegForm="sendRouteParams"
        @formBtnClick="togglePopupStep"
      />
    </a-popup-start>
  </section>
</template>

<script>
import './s_how.scss';
import { AButton, AListElement } from '@cwespb/synergyui';
import APopupStart from '@/components/_ui/a_popup_start/a_popup_start';
import MFormRegStart from '@/components/_ui/m_form_reg_start/m_form_reg_start';

export default {
  name: 's-how',
  components: {
    AButton,
    AListElement,
    APopupStart,
    MFormRegStart,
  },
  data() {
    return {
      popupVisible: false,
      formName: false,
      flagFromCloseBtn: null,
      formTitle: 'Регистрация',
      formSubtitle: 'Зарегистрируйся, чтобы мы смогли дать тебе максимально точные и полезные рекомендации',
      checkboxText: `Согласен на обработку персональных данных, получение рассылок, 
      а также c <a href="/convention"> политикой конфиденциальности</a>`,
      btnText: 'Записаться',
      typeCtrl: 'checkbox',
      typeBtn: 'checkbox',
      checked: true,
      currenForm: 'reg',
      title: 'Как это работает?',
      items: [
        {
          text: 'Пройди тесты, пойми, что тебе интересно, и выяви свои сильные стороны',
        },
        {
          text: 'Узнай больше о современных индустриях и профессиях',
        },
        {
          text: 'Выбери свой путь!',
        },
      ],
    };
  },
  computed: {
    isPopupFlag: {
      get() {
        return this.popupVisible;
      },
    },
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
  },
};
</script>
