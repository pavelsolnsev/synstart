<template>
  <div class="m-emotional-pictures">
    <div class="m-emotional-pictures__head test-head">
      <h2 class="m-emotional-pictures__title a-start-font-h2">Уровень 1</h2>
      <i class="si-close" @click="abortTest"></i>
    </div>
    <div class="m-emotional-pictures__wrapper">
      <div class="m-emotional-pictures__blocks">
        <div class="m-emotional-pictures__blocks-wrapper m-emotional-pictures__blocks-wrapper-image">
          <div
            class="m-emotional-pictures__blocks-mask"
            :class="{
              'p-mask': pictures.questions[countPosition].description === 'Картины',
              'm-mask': pictures.questions[countPosition].description === 'Мимика',
            }"
          >
            <img :src="pictures.questions[countPosition].image" alt="" />
          </div>
        </div>
        <div class="m-emotional-pictures__blocks-wrapper">
          <h6 class="m-emotional-pictures__blocks-subtitle a-font_h6">
            {{ pictures.questions[countPosition].text }}
          </h6>
          <div class="m-emotional-pictures__blocks-variants">
            <div
              class="m-emotional-pictures__blocks-variant"
              :class="{ active: selectedEmotion === variant.order }"
              v-for="variant in pictures.questions[countPosition].answers"
              :key="variant.id"
              @click="selectEmotionAnswer(variant)"
            >
              <div class="m-emotional-pictures__blocks-variant-symbol a-font_l-m">{{ variant.order }}</div>
              <span class="m-emotional-pictures__blocks-variant-text">{{ variant.value }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="m-emotional-pictures__bottom">
        <AButton
          class="m-emotional-pictures__btn-next a-button-start-xl"
          bgColor="accent"
          :disabled="selectedEmotion === null"
          label="Далее"
          @click="onNextClickHandler(selectedEmotion, pictures.questions[countPosition].id)"
        />
        <span class="m-emotional-pictures__tick a-start-font-sm">
          Вопрос {{ countPosition + 1 }} из {{ pictures.questions.length }}
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import './m_emotional_pictures.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MEmotionalPictures',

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
      selectedEmotion: null,
      results: [],

      count: null,
      countPosition: 0,
    };
  },

  computed: {
    progress() {
      return (this.countPosition / this.count) * 100;
    },
  },

  watch: {
    progress() {
      this.$emit('picturesProgress', this.progress);
    },
  },

  methods: {
    selectEmotionAnswer(variant) {
      this.selectedEmotion = variant.order;
    },
    onNextClickHandler(selectedEmotion, questionId) {
      if (this.countPosition < this.pictures.questions.length - 1) {
        const question = {};
        question.questionId = questionId;
        const { id } = this.pictures.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedEmotion,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedEmotion = null;
        this.countPosition += 1;
      } else {
        const question = {};
        question.questionId = questionId;
        const { id } = this.pictures.questions[this.countPosition].answers.find(
          (answer) => answer.order === selectedEmotion,
        );
        question.answer = Number(id);
        this.results.push(question);
        this.selectedEmotion = null;
        this.countPosition = 0;
        this.$emit('endPictures', this.results);
      }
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
