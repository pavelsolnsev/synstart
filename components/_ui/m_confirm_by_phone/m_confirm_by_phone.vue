<template>
  <div class="a-popup-start--confirm">
    <APopup class="code__confirmation" :visible="confirmationCodePopup" @close="closeConfirmationCodePopup">
      <div class="code__confirmation-content">
        <h2 class="code__confirmation-title">Вам поступит звонок</h2>
        <!-- <div class="code__confirmation-telephone">
          <span class="code__confirmation-number">+7</span>
          <span class="code__confirmation-number">000</span>
          <span class="code__confirmation-number">000</span>
          <span class="code__confirmation-number code">12</span>
          <span class="code__confirmation-number code">34</span>
        </div> -->
        <p class="code__confirmation-text">Голосовой помощник продиктует <br />4 цифры.<br /><br />Введите их:</p>
        <div class="code__confirmation-inputs">
          <input v-model="code" class="code__confirmation-input" type="text" maxlength="4" />
        </div>
        <!-- <a-control
          class="code__confirmation-checkbox"
          typeBtn="checkbox"
          typeCtrl="checkbox"
          title="Отправляя код, я соглашаюсь с политикой конфиденциальности и на получение рассылок"
          labelPosition="right"
          :checked="isChecked"
          @change="changePolicyControl"
        /> -->

        <span v-if="codeError" class="code__confirmation-error">Введенный код неверен или истек</span>

        <span v-if="+timeLeft > 0 && !sendCode" class="code__confirmation-message">
          Повторный запрос через {{ formattedTimeLeft }}
        </span>

        <a-button
          v-if="sendCode"
          id="confirmButton"
          class="code__confirmation-button"
          label="Отправить"
          bgColor="accent"
          @click="sendConfirmationCode"
        />
        <a-button
          v-if="!sendCode && +timeLeft <= 0"
          class="code__confirmation-button"
          label="Запросить код повторно"
          bgColor="accent"
          @click="getConfirmationCode('call')"
        />
        <a-button
          v-if="!sendCode && +timeLeft <= 0"
          class="code__confirmation-button"
          label="Получить код по СМС"
          bgColor="none"
          @click="getConfirmationCode('sms')"
        />
      </div>
    </APopup>
  </div>
</template>

<script>
import { AButton, APopup } from '@cwespb/synergyui';
import './m_confirm_by_phone.scss';
import getConfirmationCode from '~/api/confirmationCode';
import checkConfirmationCode from '~/api/checkConfirmationCode';

export default {
  name: 's-popup',
  components: {
    AButton,
    APopup,
  },
  props: ['phone', 'initCall'],
  data() {
    return {
      confirmationCodePopup: false,
      isChecked: true,
      uuid: null,
      codeError: false,

      timerInterval: null,
      timeLimit: 60,
      timePassed: 0,

      code: '',
      completed: false,
    };
  },
  computed: {
    sendCode() {
      return this.completed && this.isChecked;
    },
    timeLeft() {
      return this.timeLimit - this.timePassed;
    },
    formattedTimeLeft() {
      const { timeLeft } = this;
      const minutes = Math.floor(timeLeft / 60);
      let seconds = timeLeft % 60;

      if (seconds < 10) {
        seconds = `0${seconds}`;
      }

      return `${minutes}:${seconds}`;
    },
  },
  watch: {
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
      }
    },
    code() {
      if (this.code.length === 4) {
        this.completed = true;
      } else {
        this.completed = false;
      }
    },
    initCall() {
      if (this.initCall) {
        this.getConfirmationCode('call');
      }
    },
  },
  methods: {
    changePolicyControl() {
      this.isChecked = !this.isChecked;
    },

    async getConfirmationCode(type) {
      this.emailErrorMessage = '';
      this.startTimer();
      this.$emit('getCodeFail', false);

      let formattedPhone = this.phone.replace(/\s+/g, '').replace(/[^0-9]/g, '');
      if (formattedPhone[0] === '8') {
        formattedPhone = formattedPhone.replace('8', '7');
      }

      const requestData = {
        type,
        phone: +formattedPhone,
      };
      await getConfirmationCode(requestData)
        .then((response) => {
          this.uuid = response.uuid;
          this.confirmationCodePopup = true;
        })
        .catch(() => {
          if (!this.confirmationCodePopup) {
            this.$emit('getCodeFail', true);
          }
        });
    },

    async sendConfirmationCode() {
      this.codeError = false;

      const requestData = {
        uuid: this.uuid,
        code: this.code,
      };

      await checkConfirmationCode(requestData)
        .then(() => {
          this.closeConfirmationCodePopup();
          this.$emit('success');
        })
        .catch(() => {
          this.$emit('checkConfirmFail');
          this.codeError = true;
        });
    },

    onTimesUp() {
      this.resend = false;
      clearInterval(this.timerInterval);
    },

    startTimer() {
      this.timeLimit = 60;
      this.timePassed = 0;
      // eslint-disable-next-line no-return-assign
      this.timerInterval = setInterval(() => (this.timePassed += 1), 1000);
    },

    closeConfirmationCodePopup() {
      this.confirmationCodePopup = false;
      this.code = '';
      this.onTimesUp();
      this.$emit('checkConfirmFail');
    },
  },
};
</script>
