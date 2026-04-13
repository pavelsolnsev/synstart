<template>
  <div class="m-filter">
    <a-input
      class="m-filter__search"
      clearable
      icons="si-search"
      v-model="search"
      @input="searchChange"
      :placeholder="placeholder"
    />

    <div
      class="m-filter__list"
      :class="{ scrolled: items.length }"
      :style="{ maxHeight: visibleCount * 32 + 'px' }"
      v-if="items.length"
    >
      <div class="m-filter__item" v-for="(item, index) in items" :key="index" @click="onPlaceClickHandler(item)">
        {{ item.value }}
      </div>
    </div>
  </div>
</template>

<script>
import { AInput } from '@cwespb/synergyui';
// import { debounce } from '~/assets/js/debounce';
import filterPlaces from '~/api/filterPlaces';
import './m_filter.scss';

export default {
  name: 'M-filter',

  components: { AInput },

  props: {
    selectedRegion: {
      type: Object,
    },
    listItems: {
      type: Array,
    },
    visibleCount: {
      type: Number,
      default: 6,
    },
    placeholder: {
      type: String,
      default: 'Город',
    },
    fieldName: String,
  },

  data() {
    return {
      isOpen: false,
      items: [],
      search: this.selectedRegion[this.fieldName],
      placeFullName: {},
    };
  },

  computed: {
    selectedPlace: {
      get() {
        return this.selectedRegion;
      },
      set(value) {
        this.$emit('select-region', value);
      },
    },

    visibleItems() {
      return this.isOpen ? this.items : this.items.slice(0, this.visibleCount);
    },

    /* isToggleBtnVisible() {
      return (
        this.elems.length > this.visibleCount && (this.search ? this.searchedItems.length > this.visibleCount : true)
      );
    }, */
  },

  watch: {
    search() {
      if (!this.selectedPlace.isCompleted) {
        if (this.listItems) this.fetchListItems();
        else this.fetchCities();
      }
    },
  },

  methods: {
    onPlaceClickHandler(place) {
      this.items = [];
      this.selectedPlace = {
        value: place.value,
        city: place.data?.settlement_with_type || place.data?.city_with_type,
        region: place.data?.region_with_type,
        isCompleted: true,
      };

      const adress = {
        city: place.data?.settlement_with_type || place.data?.city_with_type,
        region: place.data?.region_with_type,
      };

      this.search = this.fieldName ? adress[this.fieldName] : place.value;
    },

    async fetchCities() {
      const response = await filterPlaces(this.search);
      this.items = response.suggestions;
    },

    async fetchListItems() {
      this.items = this.listItems.filter(
        (item) => this.search && item.value.toLowerCase().includes(this.search.toLowerCase()),
      );
    },

    searchChange(/* searchText */) {
      this.selectedPlace = { isCompleted: false };
      /* this.search = searchText; */

      // debounce(function debounceHandler() {
      // }, 275);
    },

    toggleList() {
      this.isOpen = !this.isOpen;
      this.btnText = this.btnText === 'Свернуть' ? this.passedBtnText : 'Свернуть';
    },
  },
};
</script>
