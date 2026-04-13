<template>
  <div class="a-date__wrapper">
    <input type="date" ref="a-date" class="a-date" v-model="valueThis" />
  </div>
</template>

<script>
import './a_date.scss';

export default {
  name: 'a-date',

  model: {
    prop: 'value',
    event: 'input',
  },

  props: {
    value: {
      type: String,
    },
  },

  computed: {
    valueThis: {
      get() {
        return this.value;
      },
      set(newValue) {
        this.$emit('input', newValue);
      },
    },
  },
};
</script>
