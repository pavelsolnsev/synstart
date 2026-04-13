<template>
  <div v-if="flags" class="a-select" tabindex="0" @focusout="handleBlur">
    <div class="a-select__input" @click="handleClick">
      <component :is="selectedLang"></component>
      <span class="a-select-lang__label a-font_m">
        {{ selectedLang }}
      </span>
    </div>
    <transition name="a-select">
      <div v-show="visible" class="a-select__list">
        <div class="a-select-lang__option" v-for="lang in langOptions" :key="lang" @click="onLangClickHandler(lang)">
          <component :is="lang"></component>
          <span class="a-select-lang__label a-select-lang__label-hoverable a-font_m">
            {{ lang }}
          </span>
        </div>
      </div>
    </transition>
  </div>

  <div v-else class="a-select a-font_m">
    <div class="a-select__input" type="text" ref="input" @click.stop="handleClick" @blur="handleBlur" readonly>
      {{ selectedItem }}
    </div>
    <div class="a-select__img" :class="{ open: visible }">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 9L12 15L18 9" stroke="#A0A8B1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>
    <transition name="a-select">
      <div class="a-select__list" @mousedown.prevent v-show="visible">
        <div class="a-select__option" v-for="(item, index) in options" @click="selectedOptionClick(item)" :key="index">
          {{ item.label }}
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import './A-select.scss';

export default {
  name: 'a-select',
  props: {
    placeholder: {
      type: String,
      required: false,
    },
    currentOption: String,
    options: Array,
    select: [String, Number, Boolean, Array],

    flags: Boolean,
    currentLang: String,
    langOptions: Array,
  },

  model: {
    prop: 'select',
    event: 'change',
  },

  data() {
    return {
      selectedLabel: '',
      selectedLang: this.currentLang,
      optionsLength: null,
      visible: false,
      mobileSelect: null,
      mobileList: [],
    };
  },

  computed: {
    selectedItem() {
      // eslint-disable-next-line no-nested-ternary
      return this.selectedLabel
        ? this.selectedLabel
        : this.placeholder
          ? this.options && this.options[this.placeholder] && this.options[this.placeholder].label
          : this.options && this.options[0].label;
    },
  },
  methods: {
    onLangClickHandler(lang) {
      this.selectedLang = lang;
      this.$emit('change-lang', lang);
      this.visible = false;
      this.$emit('options-visibility-change', this.visible);
    },

    selectedOptionClick(element) {
      this.selectedLabel = element.label;
      this.visible = false;

      this.$emit('change', element.value);
      this.$emit('options-visibility-change', this.visible);
    },

    handleClick() {
      this.visible = !this.visible;
      this.$emit('options-visibility-change', this.visible);
      if (this.visible) {
        this.$nextTick(() => {
          document.addEventListener('click', this.hideSelect);
        });
      }
    },

    hideSelect() {
      this.visible = false;
      document.removeEventListener('click', this.hideSelect);
    },

    handleBlur() {
      this.visible = false;
      this.$emit('options-visibility-change', this.visible);
    },
  },
};
</script>
