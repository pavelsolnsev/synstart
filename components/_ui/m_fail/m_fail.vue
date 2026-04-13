<template>
  <div class="m-fail">
    <template v-if="stageFailureData">
      <h2 class="m-fail__title a-start-font-h2">{{ stageFailureData.title }}</h2>
      <div class="m-fail__content">
        <p class="m-fail__desc a-font_h4">
          {{ stageFailureData.subtitle }}
        </p>
      </div>
      <div class="m-fail__bottom">
        <AButton class="m-fail__btn a-button-start-xl" bgColor="accent" label="Далее" @click="nextLevel" />
      </div>
    </template>
    <template v-else>
      <h2 class="m-fail__title a-start-font-h2">Увы, время вышло</h2>
      <div class="m-fail__content">
        <p class="m-fail__desc a-font_h4">
          Придётся начать сначала. Жми на&nbsp;красную кнопку, тест начнётся сразу с&nbsp;первого вопроса
        </p>
      </div>
      <div class="m-fail__bottom">
        <AButton class="m-fail__btn a-button-start-xl" bgColor="accent" label="Начать" @click="returnToSequence" />
        <AButton
          class="m-fail__btn a-button-start-xl"
          bgColor="ghost-primary"
          label="К списку тестов"
          @click="toTestList"
        />
      </div>
    </template>
  </div>
</template>

<script>
import './m_fail.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MResults',

  props: {
    stageFailureData: Object,
  },

  components: {
    AButton,
  },

  methods: {
    returnToSequence() {
      this.$emit('returnToSequence');
    },
    toTestList() {
      this.$emit('toTestList');
    },
    nextLevel() {
      this.$emit('nextLevel');
    },
  },
};
</script>
