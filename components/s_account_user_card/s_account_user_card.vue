<template>
  <section class="s-account-user-card">
    <div class="s-account-user-card__col-left">
      <div class="s-account-user-card__img-wrapper a-user__avatar">
        <img :src="require(`~/assets/images/${ImgAvatar}`)" alt="" class="s-account-user-card__img" />
      </div>
      <div class="s-account-user-card__user-info">
        <p class="s-account-user-card__user-name">{{ name }}</p>
        <p class="s-account-user-card__user-surname">{{ surname }}</p>
        <!-- //! Временно скрыли кнопку изменения данных -->
        <!-- <a-button
          class="s-account-user-card__user-change"
          @click="openPopup"
          bgColor="none"
          label="Изменить данные"
        ></a-button> -->
      </div>
    </div>
    <div class="s-account-user-card__col-right">
      <p class="s-account-user-card__bonus">{{ bonusTxt }}</p>
      <a-button bgColor="ghost-primary" label="Подробнее" iconPosition="left" />
      <i class="btn-icon si-info"></i>
      <img :src="require(`~/assets/images/${iconBonus}`)" alt="" class="s-account-user-card__icon-bonus" />
    </div>
    <APopupStart :visible="popupFlag" @close="popupFlag = false">
      <div class="s-account-user-card__popup">
        <m-form
          ref="form"
          id="form"
          :isVertical="false"
          :title="popupTitle"
          titleClass="s-account-user-card__popup-h3"
          :btnText="btnText"
          :checked="checked"
          :submitDisabled="!validFlag"
          @submit-disabled="validFlag = $event"
          @click="sendForm"
        >
          <template v-slot:inputs>
            <a-input
              class="m-form__input"
              label="Имя"
              placeholder="Имя"
              type="text"
              @input="validFormData"
              v-model="fieldsData.name"
            />
            <a-input
              class="m-form__input"
              label="Фамилия"
              placeholder="Фамилия"
              type="text"
              @input="validFormData"
              v-model="fieldsData.surname"
            />
            <div class="tel-input__wrapper">
              <label for="vue-tel" class="a-input__label a-input__label--large">Телефон</label>
              <vue-tel-input
                id="vue-tel"
                placeholder="Телефон"
                type="phone"
                @input="validFormData"
                v-bind="vueTelOpts"
                @validate="validatePhone"
                v-model="fieldsData.phone"
              >
              </vue-tel-input>
            </div>
            <a-input
              class="m-form__input"
              label="Почта"
              placeholder="Почта"
              type="email"
              @input="validFormData"
              v-model="fieldsData.email"
            />
          </template>
        </m-form>
      </div>
    </APopupStart>
  </section>
</template>

<script>
import { VueTelInput } from 'vue-tel-input';
import { AButton, MForm } from '@cwespb/synergyui';
import AInput from '~/components/_ui/a_input/a_input';
import APopupStart from '@/components/_ui/a_popup_start/a_popup_start';
import './s_account_user_card.scss';
import 'vue-tel-input/dist/vue-tel-input.css';

export default {
  name: 's_account_user_card',
  components: {
    AButton,
    APopupStart,
    MForm,
    AInput,
    VueTelInput,
  },
  data() {
    return {
      bonusTxt: 'Копи баллы — получай подарки',
      iconBonus: 'icon-bonus.png',
      popupTitle: 'Изменить данные',
      popupFlag: false,
      fieldsData: {
        name: '',
        surname: '',
        phone: '',
        email: '',
      },
      vueTelOpts: {
        mode: 'international',
        preferredCountries: ['RU', 'US'],
        wrapperClasses: '',
        inputClasses: '',
        inputOptions: {
          showDialCode: false,
          placeholder: 'Телефон',
          maxlength: 14,
        },
      },
      btnText: 'Сохранить',
      checked: true,
      validFlag: false,
      validPhone: false,
    };
  },
  props: {
    ImgAvatar: {
      type: String,
    },
  },
  computed: {
    name() {
      return this.$store.getters.user.name;
    },
    surname() {
      return this.$store.getters.user.surname;
    },
  },
  mounted() {
    this.$emit('form-ref', this.$refs.form);

    const loadDataForm = this.$lander.storage.load('popupform');
    if (loadDataForm) this.fieldsData = loadDataForm;

    const dataForm = [
      { value: this.fieldsData.name },
      { value: this.fieldsData.surname },
      { value: this.fieldsData.email },
      { value: this.fieldsData.question },
    ];
    this.validFlag = this.$lander.valid(dataForm);
  },
  methods: {
    openPopup() {
      this.popupFlag = true;
    },
    sendForm() {
      this.$lander.send(this.fieldsData).then(() => {});

      this.popupFlag = false;
    },
    validatePhone(value) {
      this.validPhone = value.valid;
      if (value.valid) {
        this.vueTelOpts.inputOptions.maxlength = value.number.length;
      }
      this.$lander.storage.save('popupform', this.fieldsData);
    },
    validFormData() {
      const dataForm = [{ value: this.fieldsData.name }, { value: this.fieldsData.email, type: 'email' }];
      this.validFlag = this.$lander.valid(dataForm) && this.validPhone;
    },
  },
};
</script>
