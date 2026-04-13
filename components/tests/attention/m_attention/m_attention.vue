<template>
  <div :class="['m-attention', { 'test-bg-top test-bg-bottom': preview }]" v-if="timeLeft || isLastLevel">
    <template v-if="preview">
      <div class="noise"></div>
      <div class="m-attention__preview">
        <img class="m-attention__preview-image" :src="this.section.questions[0].image" alt="" />
        <div class="m-attention__preview-text a-font_h4" v-html="this.section.questions[0].description"></div>
        <AButton
          class="m-attention__preview-btn-begin a-button-start-xl"
          size="medium"
          bgColor="ghost-primary"
          label="Продолжить"
          @click="startClickHandler"
        />
      </div>
    </template>
    <template v-if="test">
      <div class="m-attention__head">
        <h2 class="m-attention__head-title a-start-font-h2">
          Найди все <img class="m-attention__head-image" :src="section.questions[0].image" alt="" />
        </h2>
        <div class="m-attention__timer timer">
          <img class="timer__icon" src="icons/m-logic-test-part/clock.svg" alt="icon" />
          <div class="timer__text a-start-font-sm">
            {{ formattedTimeLeft }}
          </div>
        </div>
        <i class="si-close" @click="abortTest"></i>
      </div>
      <table class="m-attention__table" :key="key">
        <tr
          v-for="(col, colIndex) in Object.keys(finalAnswers).length"
          :key="`col-${colIndex}`"
          class="m-attention__row"
        >
          <td
            class="m-attention__column"
            v-for="(row, rowIndex) in finalAnswers[colIndex]"
            :style="`mask-image: url(${row.value}); -webkit-mask-image: url(${row.value});`"
            :key="`row-${rowIndex}`"
            :id="`${colIndex}-${rowIndex}`"
            @click="onClickImage(row, rowIndex, colIndex)"
          >
            <img
              :id="`image-${colIndex}-${rowIndex}`"
              class="m-attention__image"
              :src="row.value"
              :alt="`row-${row.value + colIndex + rowIndex}`"
            />
          </td>
        </tr>
      </table>
    </template>
  </div>
  <MFail v-else :stageFailureData="stageFailureData" @nextLevel="nextLevel" />
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import './m_attention.scss';
import MFail from '~/components/_ui/m_fail/m_fail';

export default {
  name: 'MAttention',

  components: {
    AButton,
    MFail,
  },

  props: {
    section: {
      type: Object,
      default() {
        return {};
      },
    },
    isLastLevel: Boolean,
  },

  data() {
    return {
      preview: true,
      test: false,

      answers: [],
      finalAnswers: {},

      results: [],

      timePassed: 0,
      timerInterval: null,
      stageFailureData: {
        title: 'Время вышло!',
        subtitle: 'Переходи к следующему этапу',
      },

      key: 1,
    };
  },

  computed: {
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
      return this.section.execution_time - this.timePassed;
    },
  },

  watch: {
    results: {
      handler() {
        if (this.results.length === this.section.questions[0].table.correct_elements_count) {
          this.counting(this.results);
        }
      },
      deep: true,
    },

    timeLeft(newValue) {
      if (newValue === 0) {
        this.onTimesUp();
        if (this.isLastLevel) this.counting(this.results);
      }
    },
  },

  methods: {
    random(min, max) {
      const rand = min + Math.random() * (max + 1 - min);
      return Math.floor(rand);
    },

    shuffle(array) {
      // eslint-disable-next-line no-plusplus
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        // eslint-disable-next-line no-param-reassign
        [array[i], array[j]] = [array[j], array[i]];
      }
    },

    onClickImage(row, rowIndex, colIndex) {
      const td = document.getElementById(`${colIndex}-${rowIndex}`);
      const image = document.getElementById(`image-${colIndex}-${rowIndex}`);
      if (!this.results.includes(row)) {
        this.results.push(row);
        td.style.background = 'var(--a-color_corporate--yellow)';
        image.style.opacity = '0';
      }
    },

    counting(arr) {
      const answers = {};

      // eslint-disable-next-line no-plusplus,no-return-assign
      arr.forEach((item) => (answers[item.id] ? answers[item.id]++ : (answers[item.id] = 1)));

      const allAnswers = Object.keys(answers).map((item) => ({
        answerId: parseInt(item, 10),
        count: answers[item],
      }));

      const results = {
        questionId: this.section.questions[0].id,
        answer: allAnswers,
      };

      this.$emit('endPart', results);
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
    startClickHandler() {
      this.preview = false;
      this.test = true;
      this.startTimer();
    },
    nextLevel() {
      this.counting(this.results);
    },
  },

  mounted() {
    this.answers = this.section.questions[0].answers;
    // eslint-disable-next-line no-plusplus
    for (let i = 0; i < this.section.questions[0].table.row_count; i++) {
      const columnAnswers = new Array(this.section.questions[0].table.column_count).fill('');
      let newTest = [];
      this.finalAnswers[i] = [];
      let count = 0;
      columnAnswers.forEach(() => {
        if (count < this.answers.length) {
          const answersLength = this.answers.length;
          const columnCount = this.section.questions[0].table.column_count;

          const repeatedUniqueAnswers = columnCount / answersLength;

          let j = 0;

          while (j < repeatedUniqueAnswers) {
            newTest.push(this.answers[count]);
            // eslint-disable-next-line no-plusplus
            j++;
          }
          // eslint-disable-next-line no-plusplus
          count++;
        }
      });
      this.shuffle(newTest);
      newTest = newTest.map((item, index) => {
        const newItem = { ...{}, ...item };
        newItem.unique = `col-${i}_idx-${index}`;
        return newItem;
      });
      this.finalAnswers[i] = newTest;
    }
    this.key += 1;
  },
};
</script>
