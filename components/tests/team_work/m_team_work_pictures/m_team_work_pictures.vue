<template>
  <div class="m-team-work-pictures">
    <template v-if="firstPrev">
      <div class="m-team-work-pictures__head test-head">
        <h2 class="m-team-work-pictures__title a-start-font-h2">А теперь самое интересное</h2>
        <i class="si-close" @click="abortTest"></i>
      </div>
      <div class="m-team-work-pictures__content">
        <div class="m-team-work-pictures__wrapper">
          <div class="m-team-work-pictures__prev" v-html="pictures.description"></div>
          <div class="m-team-work-pictures__bottom">
            <AButton
              class="m-team-work-pictures__btn-next a-button-start-xl"
              bgColor="accent"
              label="Все понятно"
              @click="goToNextPrevHandler"
            />
          </div>
        </div>
      </div>
    </template>
    <template v-if="secondPrev">
      <div class="m-team-work-pictures__head test-head">
        <h2 class="m-team-work-pictures__title a-start-font-h2">Пример вопроса</h2>
        <i class="si-close" @click="abortTest"></i>
      </div>
      <div class="m-team-work-pictures__content">
        <div class="m-team-work-pictures__wrapper">
          <div class="m-team-work-pictures__example">
            <div class="m-team-work-pictures__example-question-images">
              <div
                v-for="image in pictures.examples.images"
                :key="image.id"
                class="m-team-work-pictures__example-question-image example"
              >
                <img class="m-team-work-pictures__example-image" :src="image.image" alt="" />
              </div>
            </div>
            <div class="m-team-work-pictures__example-text a-font_xxl" v-html="pictures.examples.description"></div>
            <div class="m-team-work-pictures__example-answer-images">
              <div
                v-for="answer in pictures.examples.answers"
                :key="answer.id"
                class="m-team-work-pictures__example-answer-image"
              >
                <img class="m-team-work-pictures__example-image" :src="answer.value" alt="" />
              </div>
            </div>
          </div>
          <div class="m-team-work-pictures__bottom">
            <AButton
              class="m-team-work-pictures__btn-next a-button-start-xl"
              bgColor="accent"
              label="Окей, начнем!"
              @click="startTestHandler"
            />
          </div>
        </div>
      </div>
    </template>
    <template v-if="startTest">
      <div class="m-team-work-pictures__head test-head">
        <h2 class="m-team-work-pictures__title a-start-font-h2">Уровень 2</h2>
        <div class="m-team-work-pictures__timer timer">
          <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
          <div class="timer__text a-start-font-sm">
            {{ formattedTimeLeft }}
          </div>
        </div>
        <i class="si-close" @click="abortTest"></i>
      </div>
      <div class="m-team-work-pictures__content">
        <div class="m-team-work-pictures__wrapper">
          <div class="m-team-work-pictures__row">
            <div class="m-team-work-pictures__timer timer timer--mobile">
              <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
              <div class="timer__text a-start-font-sm">
                {{ formattedTimeLeft }}
              </div>
            </div>
          </div>
          <div class="m-team-work-pictures__example">
            <div class="m-team-work-pictures__example-question-images">
              <div
                v-for="image in pictures.questions[countPosition].images"
                :key="image.id"
                class="m-team-work-pictures__example-question-image question"
              >
                <img class="m-team-work-pictures__example-image" :src="image.image" alt="" />
              </div>
            </div>
            <div
              class="m-team-work-pictures__example-text a-font_xxl"
              v-html="pictures.questions[countPosition].text"
            ></div>
            <div class="m-team-work-pictures__example-answer-images">
              <div
                v-for="answer in pictures.questions[countPosition].answers"
                :key="answer.id"
                class="m-team-work-pictures__example-answer-image answer"
                :class="{ active: selectedPicture === answer.order }"
                @click="selectPicture(answer)"
              >
                <div
                  class="m-team-work-pictures__example-answer-image-symbol a-font_l-m"
                  :class="{ active: selectedPicture === answer.order }"
                >
                  {{ answer.symbol }}
                </div>
                <img class="m-team-work-pictures__example-image" :src="answer.value" alt="" />
              </div>
            </div>
          </div>
          <div class="m-team-work-pictures__bottom">
            <AButton
              class="m-team-work-pictures__btn-next a-button-start-xl"
              bgColor="accent"
              :disabled="selectedPicture === null"
              label="Далее"
              @click="onNextClickHandler(selectedPicture, pictures.questions[countPosition].id)"
            />
            <span class="m-team-work-pictures__tick a-start-font-sm">
              Вопрос {{ countPosition + 1 }} из {{ pictures.questions.length }}
            </span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import './m_team_work_pictures.scss';

export default {
  name: 'MTeamWorkPictures',

  components: {
    AButton,
  },

  props: {
    pictures: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  data() {
    return {
      firstPrev: true,
      secondPrev: false,
      startTest: false,

      selectedPicture: null,
      results: [],

      timePassed: 0,
      timerInterval: null,

      count: null,
      countPosition: 0,
    };
  },

  computed: {
    progress() {
      return (this.countPosition / this.count) * 100;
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
    timeLeft() {
      return this.pictures.execution_time - this.timePassed;
    },
  },

  watch: {
    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
        this.$emit('endPictures', this.results);
      }
    },
    progress() {
      this.$emit('picturesProgress', this.progress);
    },
  },

  methods: {
    goToNextPrevHandler() {
      this.firstPrev = false;
      this.secondPrev = true;
    },
    startTestHandler() {
      this.secondPrev = false;
      this.startTest = true;
      this.startTimer();
    },
    selectPicture(answer) {
      this.selectedPicture = answer.order;
    },
    onNextClickHandler(selectedPicture, questionId) {
      if (this.countPosition < this.pictures.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        const { id } = this.pictures.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedPicture,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPicture = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        const { id } = this.pictures.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedPicture,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedPicture = null;
        this.countPosition = 0;
        this.$emit('endPictures', this.results);
      }
    },
    onTimesUp() {
      clearInterval(this.timerInterval);
    },
    startTimer() {
      this.timerInterval = setInterval(() => {
        this.timePassed += 1;
      }, 1000);
    },
    abortTest() {
      this.$emit('abortTest');
    },
  },

  mounted() {
    this.count = this.pictures.questions.length;
  },
};
</script>
