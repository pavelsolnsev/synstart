<template>
  <div :class="['m-quiz', { ...quizClasses }]">
    <!-- quiz -->
    <div class="m-quiz__box">
      <div class="m-quiz__questions-count a-font_h6">{{ questionsCountText }}</div>
      <div class="m-quiz__quiz" v-if="countPosition != count">
        <div class="m-quiz__questions">
          <h5 class="m-quiz__question a-font_h5">{{ dataQuestion[countPosition].name }}</h5>
          <span v-if="isMultiAnswer">выберите несколько вариантов ответа</span>
        </div>
        <div :class="['m-quiz__answers', { 'm-quiz__answers--f-wrap': isMultiAnswer }]">
          <div class="m-quiz__control" v-for="(item, index) in dataQuestion[countPosition].answers.data" :key="index">
            <a-control
              :title="item.name"
              :typeBtn="isMultiAnswer ? 'checkbox' : 'radio'"
              :typeCtrl="isMultiAnswer ? 'checkbox' : 'radiobutton'"
              labelPosition="right"
              :valueControl="item.name"
              v-model="item.checked"
              @change="changeQuiz(item, dataQuestion[countPosition].answers.data, dataQuestion[countPosition].options)"
            >
            </a-control>
          </div>
          <div class="m-quiz__prev-box">
            <div class="m-quiz__prev" v-if="countPosition > 0" @click="prevQuiz">
              <i class="si-chevron-left"></i>Предыдущий вопрос
            </div>
          </div>
          <div class="m-quiz__button-wrap" v-if="showNextBtnQuiz">
            <a-button
              class="m-quiz__button"
              :disabled="btnNextDisabled"
              bgColor="accent"
              label="Далее"
              size="large"
              @click="nextQuiz"
            ></a-button>
          </div>
          <div class="m-quiz__img" v-if="ImgSrc">
            <img :src="require(`~/assets/images/${ImgSrc}`)" alt="image" />
          </div>
          <div class="m-quiz__decoration">
            <swiper class="m-quiz__swiper" :options="swiperOption">
              <swiper-slide class="m-quiz__swiper-slide" v-for="(item, id) in bannerSlides" :key="id">
                <img :src="require(`~/assets/images/main/${item.img}`)" alt="image" />
              </swiper-slide>
            </swiper>
          </div>
        </div>
      </div>

      <!-- finish form -->
      <template v-else-if="view">
        <SAccountTestsResult @bannerBtnClick="resultBtnClickHandle" :hideTitle="true" />
      </template>
      <div v-else class="m-quiz__finish">
        <template v-if="!accountView">
          <div class="m-quiz__finish-text">
            <h5 class="m-quiz__finish-title a-font_h5">Зарегистрируйся, чтобы узнать результат</h5>
            <div class="m-quiz__finish-desc a-font_l-m">
              После регистрации мы создадим для тебя профиль, где тебя ждет много интересного.
            </div>
          </div>
          <div class="m-quiz__finish-inputs">
            <div class="m-quiz__finish-data">
              <span v-if="errorMessage" class="m-quiz__code-error">Попробуйте повторить регистрацию позже</span>
              <a-input placeholder="Имя" v-model="send.name" @input="validFormData"></a-input>
              <vue-tel-input
                placeholder="Телефон"
                type="phone"
                v-bind="vueTelOpts"
                @input="validatePhone"
                @change="validFormData"
                v-model="send.phone"
              >
              </vue-tel-input>
              <a-input
                :label="emailErrorMessage"
                :labelIcon="emailErrorMessage ? 'si-info' : ''"
                :condition="emailErrorMessage ? 'error' : 'base'"
                placeholder="Почта"
                type="email"
                @input="validFormData"
                v-model="send.email"
              />
              <a-button
                bgColor="accent"
                size="large"
                label="Отправить заявку"
                :disabled="!sogl || !validFlag || !validPhone"
                @click="sendQuiz"
              ></a-button>
            </div>
            <div class="m-quiz__finish-sogl">
              <a-control
                typeBtn="checkbox"
                typeCtrl="checkbox"
                v-model="sogl"
                labelPosition="right"
                :labelText="checkboxText"
              >
              </a-control>
            </div>
            <div class="m-quiz__img" v-if="ImgSrc">
              <img :src="require(`~/assets/images/${ImgSrc}`)" alt="image" />
            </div>
            <div class="m-quiz__decoration">
              <swiper class="m-quiz__swiper" :options="swiperOption">
                <swiper-slide class="m-quiz__swiper-slide" v-for="(item, id) in bannerSlides" :key="id">
                  <img :src="require(`~/assets/images/main/${item.img}`)" alt="image" />
                </swiper-slide>
              </swiper>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="m-quiz__finish-text">
            <h5 class="m-quiz__finish-title a-font_h5">Поздравляем, вы прошли тест.</h5>
            <div class="m-quiz__finish-desc a-font_l-m" :style="`padding-bottom: 0;`">
              Происходит подсчёт результатов. Страница обновится автоматически.
            </div>
          </div>
        </template>
      </div>
      <div class="m-quiz__navbar" v-if="toggleProgressbar" :class="isProgressbar ? 'm-quiz__navbar-finish' : ''">
        <div
          class="m-quiz__navbar-item"
          :class="`m-quiz__navbar-item-${index}`"
          v-for="index in count"
          :key="index"
        ></div>
      </div>
    </div>

    <MConfirmByPhone
      :initCall="initCall"
      :phone="send.phone"
      @success="successConfirmationCode"
      @checkConfirmFail="initCall = false"
      @getCodeFail="errorMessage = $event"
    />
  </div>
</template>

<script>
import { VueTelInput } from 'vue-tel-input';
import { AButton, AControl } from '@cwespb/synergyui';
import AInput from '~/components/_ui/a_input/a_input';
import './m_quiz.scss';
import uniqueUserData from '~/api/uniqueUserData';
import { Swiper, SwiperSlide } from 'vue-awesome-swiper';

export default {
  name: 'm-quiz',
  components: {
    AControl,
    AButton,
    AInput,
    VueTelInput,
    Swiper,
    SwiperSlide,
  },

  data() {
    return {
      dataQuiz: true,
      banerFlag: true,
      btnNextDisabled: true,
      count: null,
      countPosition: 0,
      isProgressbar: false,
      ImgSrc: ['main/banner_img.png'],
      vueTelOpts: {
        mode: 'international',
        preferredCountries: ['RU', 'US'],
        autoFormat: true,
        inputOptions: {
          showDialCode: false,
          placeholder: 'Телефон',
          maxlength: 14,
        },
      },
      maxPhoneLength: 16,
      localRuPhoneLength: 11,
      listAnswers: [],
      answer: '',

      send: {
        name: '',
        phone: '',
        email: '',
        password: '',
        with_test: true,
      },
      sogl: true,
      validFlag: false,
      validPhone: false,
      // eslint-disable-next-line max-len
      checkboxText: `Я даю согласие на обработку персональных данных в рамках демо-версии и соглашаюсь c <a href="/convention">политикой конфиденциальности</a>`,
      bannerSlides: [
        {
          id: 1,
          img: 'icon-01.png',
        },
        {
          id: 2,
          img: 'icon-02.png',
        },
        {
          id: 3,
          img: 'icon-03.png',
        },
        {
          id: 4,
          img: 'icon-04.png',
        },
        {
          id: 5,
          img: 'icon-05.png',
        },
      ],
      initCall: false,
      errorMessage: false,
      swiperOption: {
        slidesPerView: 1,
        spaceBetween: 8,
        centeredSlides: true,
        loop: true,
        autoplay: {
          delay: 2500,
          disableOnInteraction: false,
          reverseDirection: true,
        },
      },
    };
  },

  props: {
    methods: Array,
    quizId: Number,
    view: String,
    accountView: {
      type: Boolean,
      default: false,
    },
    questions: {
      type: Array,
      default: () => [],
    },
    emailErrorMessage: {
      type: String,
      default: '',
    },
  },

  watch: {
    countPosition() {
      if (this.countPosition === this.dataQuestion.length) {
        this.quizCompleteData();
        this.$emit('isAccountComplete', this.send);
      }
      if (this.countPosition === this.count) {
        this.isProgressbar = true;
      }
    },
  },
  computed: {
    progress() {
      return (this.countPosition / this.count) * 100;
    },
    isMultiAnswer() {
      const { options } = this.dataQuestion[this.countPosition];
      return options && options.multiple;
    },
    questionsCountText() {
      return this.countPosition !== this.count
        ? `Вопрос ${this.countPosition + 1} из ${this.dataQuestion.length}`
        : 'Ты справился!';
    },
    showNextBtnQuiz() {
      const options = this.dataQuestion[this.countPosition]?.options;
      return options?.multiple && !options?.multipleMax;
    },
    quizClasses() {
      return {
        [`m-quiz--${this.view}`]: this.view,
      };
    },
    toggleProgressbar() {
      return this.view ? this.countPosition !== this.dataQuestion.length : true;
    },
    dataQuestion() {
      return [...this.questions];
    },
  },

  async fetch() {
    this.count = this.dataQuestion.length;
  },

  mounted() {
    this.$nextTick(function () {
      const loadDataForm = this.$lander.storage.load('quizform');
      const loadData = {
        name: loadDataForm?.name,
        phone: loadDataForm?.phone,
        email: loadDataForm?.email,
      };
      if (loadDataForm) this.send = { ...this.send, ...loadData };
      const dataForm = [{ value: this.send.name }, { value: this.send.email, type: 'email' }];
      this.validFlag = this.$lander.valid(dataForm);
      this.validFormData();
    });
    this.dataQuestion.forEach(({ answers }) => {
      if (answers) {
        answers.data.forEach((item) => this.$set(item, 'checked', false));
      }
    });
  },

  methods: {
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
      const dataForm = [{ value: this.send?.name }, { value: this.send?.email, type: 'email' }];
      this.validFlag = this.$lander.valid(dataForm) && this.validPhone;
      this.$lander.storage.save('quizform', this.send);
    },
    prevQuiz() {
      this.countPosition -= 1;
      this.setBtnNextState();
      this.resultProgressDecrement();
    },
    nextQuiz() {
      this.countPosition += 1;
      this.setBtnNextState();
    },
    setBtnNextState() {
      const btnNextState = this.listAnswers[this.countPosition]?.disabled;
      this.btnNextDisabled = btnNextState === undefined || btnNextState;
    },

    async startQuiz() {
      this.banerFlag = false;
    },

    quizCompleteData() {
      const questions = this.listAnswers.map((item) => ({ questionId: item.questionId, answerId: item.answerIds }));
      const testResults = this.listAnswers.map((item) => `${item.questionName} – ${item.answerName} \n`).join();
      let dataQuiz = null;
      dataQuiz = {
        quizId: this.quizId,
        questions,
        testResults,
      };
      localStorage.setItem('dataQuiz', JSON.stringify(dataQuiz));
    },

    async sendQuiz() {
      this.$emit('resetErrors');
      this.errorMessage = false;
      this.initCall = await this.checkUniqueUserData();
    },
    async checkUniqueUserData() {
      try {
        await uniqueUserData({ email: this.send?.email });
        this.$emit('resetErrors');
        return true;
      } catch (err) {
        const error = err.response?.data?.errors;
        const emailMessage = error?.email && error?.email[0];
        this.$emit('setEmailErrorMessage', emailMessage || '');
        return false;
      }
    },
    successConfirmationCode() {
      this.initCall = false;
      this.quizCompleteData();
      this.$emit('isQuizComplete', this.send);
    },

    changeQuiz(current, variants, { multiple, multipleMax } = {}) {
      const answer = [];

      variants
        .filter((item) => {
          const itemLink = item;
          if (!multiple && item !== current) itemLink.checked = false;
          return item.checked;
        })
        .forEach((item) => answer.push(item.id));

      if (multiple && !multipleMax) this.btnNextDisabled = answer.length < 1;

      this.listAnswers[this.countPosition] = {
        answerIds: answer,
        answerName: current.name,
        questionId: this.dataQuestion[this.countPosition].id,
        questionName: this.dataQuestion[this.countPosition].name,
        disabled: this.btnNextDisabled,
      };
      this.resultProgressIncrement();
      if (!multiple || (multipleMax && multipleMax === answer.length)) this.nextQuiz();
    },
    resultBtnClickHandle(key) {
      this.$emit('bannerBtnClick', key);
    },

    resultProgressIncrement() {
      const items = document.querySelector('.m-quiz__navbar');
      items.children.forEach((item) => {
        if (item.classList.contains(`m-quiz__navbar-item-${this.countPosition + 1}`)) {
          item.classList.add('active');
        }
      });
    },

    resultProgressDecrement() {
      const items = document.querySelector('.m-quiz__navbar');
      items.children.forEach((item) => {
        if (item.classList.contains(`m-quiz__navbar-item-${this.countPosition + 1}`)) {
          item.classList.remove('active');
        }
      });
    },
  },
};
</script>
