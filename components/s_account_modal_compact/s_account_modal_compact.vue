<template>
  <section class="s-account-modal-welcome">
    <APopupStart :visible="isPopupFlag">
      <div class="s-account-modal-welcome__wrapper">
        <div class="s-account-modal-welcome__swiper">
          <swiper ref="awesomeSwiper_compact" :options="swiperOptionB">
            <swiper-slide v-for="(modal, index) in modalDataB" :key="index" class="s-account-modal-welcome__slide">
              <h3 class="s-account-modal-welcome__title" v-html="modal.title"></h3>
              <h3 class="s-account-modal-welcome__subtitle" v-if="modal.subtitle" v-html="modal.subtitle"></h3>
              <p class="s-account-modal-welcome__label" v-if="modal.label" v-html="modal.label"></p>
              <div v-if="modal.type === 'city'">
                <a-input
                  class="s-account-modal-welcome__search"
                  clearable
                  icons="si-search"
                  v-model="search"
                  placeholder="Ваш город"
                />
                <div class="s-account-modal-welcome__cities">
                  <template v-if="search">
                    <div
                      class="s-account-modal-welcome__city"
                      :class="{ active: item.value === selectedData.city }"
                      v-for="(item, index) in suggestedCities"
                      :key="index"
                      @click="selectItemClickHandler(item, 'city')"
                    >
                      <p class="s-account-modal-welcome__city-label" v-html="item.value"></p>
                      <i
                        v-if="item.value === selectedData.city"
                        class="s-account-modal-welcome__city-selected si-done"
                      ></i>
                    </div>
                  </template>
                  <template v-else>
                    <div
                      class="s-account-modal-welcome__city"
                      :class="{ active: item.value === selectedData.city }"
                      v-for="(item, index) in defaultCities"
                      :key="index"
                      @click="selectItemClickHandler(item, 'city')"
                    >
                      <p class="s-account-modal-welcome__city-label" v-html="item.value"></p>
                      <i
                        v-if="item.value === selectedData.city"
                        class="s-account-modal-welcome__city-selected si-done"
                      ></i>
                    </div>
                  </template>
                </div>
              </div>
              <div class="s-account-modal-welcome__content" v-if="modal.items">
                <div class="s-account-modal-welcome__items">
                  <template v-if="modal.type === 'year'">
                    <div
                      class="s-account-modal-welcome__item year"
                      v-for="(item, index) in modal.items"
                      :class="{ active: item.value === selectedData.year }"
                      :key="index"
                      @click="selectItemClickHandler(item.value, 'year')"
                    >
                      {{ item.value }}
                    </div>
                  </template>
                  <template v-if="modal.type === 'course'">
                    <div
                      class="s-account-modal-welcome__item course"
                      :class="{ active: item.value === selectedData.course }"
                      v-for="(item, index) in modal.items"
                      :key="index"
                      @click="selectItemClickHandler(item.value, 'course')"
                    >
                      {{ item.value }}
                    </div>
                  </template>
                </div>
              </div>
              <div class="s-account-modal-welcome__content" v-if="modal.cards">
                <div class="s-account-modal-welcome__cards">
                  <m-card-industry
                    class="modal"
                    v-for="card in slicedCards"
                    :key="card.id"
                    :title="card.name"
                    :iconClasses="`${card.icon}`"
                    :bgColor="card.nameColor"
                  />
                </div>
              </div>
              <p class="s-account-modal-welcome__description" v-if="modal.description" v-html="modal.description"></p>
            </swiper-slide>
          </swiper>
        </div>
        <a-button
          class="s-account-modal-welcome__btn slide__next"
          bgColor="custom"
          :disabled="disableButton"
          :label="getLabel"
          size="xlarge"
          @click="getCurrentSlide"
        />
        <div
          class="s-account-modal-welcome__pagination s-account-modal-welcome__pagination-compact"
          slot="pagination"
        ></div>
      </div>
    </APopupStart>
  </section>
</template>

<script>
import { AButton, AInput } from '@cwespb/synergyui';
import { Swiper, SwiperSlide } from 'vue-awesome-swiper';
import MCardIndustry from '~/components/_ui/m_card_industry/m_card_industry';
import APopupStart from '@/components/_ui/a_popup_start/a_popup_start';
import filterPlaces from '~/api/filterPlaces';

export default {
  name: 's_account_modal_compact',
  components: {
    AButton,
    AInput,
    APopupStart,
    MCardIndustry,
    Swiper,
    SwiperSlide,
  },

  props: {
    modalDataB: {
      type: Array,
    },
    popupFlag: {
      type: Boolean,
      default: false,
    },
    cardsList: {
      type: Array,
      default() {
        return [];
      },
    },
  },

  data: () => ({
    currentSlide: 0,
    swiperOptionB: {
      slidesPerView: 'auto',
      spaceBetween: 20,
      resistance: true,
      allowTouchMove: false,
      autoHeight: true,
      resistanceRatio: 0,
      pagination: {
        el: '.s-account-modal-welcome__pagination-compact',
      },
      navigation: {
        nextEl: '.slide__next',
      },
    },
    search: '',
    defaultCities: [
      {
        value: 'Москва',
        data: {
          region_with_type: 'г Москва',
        },
      },
      {
        value: 'Екатеринбург',
        data: {
          region_with_type: 'Свердловская обл',
        },
      },
      {
        value: 'Краснодар',
        data: {
          region_with_type: 'Краснодарский край',
        },
      },
      {
        value: 'Нижний Новгород',
        data: {
          region_with_type: 'Нижегородская обл',
        },
      },
      {
        value: 'Новосибирск',
        data: {
          region_with_type: 'Новосибирская обл',
        },
      },
      {
        value: 'Ростов-на-Дону',
        data: {
          region_with_type: 'Ростовская обл',
        },
      },
      {
        value: 'Самара',
        data: {
          region_with_type: 'Самарская обл',
        },
      },
      {
        value: 'Санкт-Петербург',
        data: {
          region_with_type: 'г Санкт-Петербург',
        },
      },
      {
        value: 'Уфа',
        data: {
          region_with_type: 'Респ Башкортостан',
        },
      },
      {
        value: 'Челябинск',
        data: {
          region_with_type: 'Челябинская обл',
        },
      },
    ],
    suggestedCities: [],
    selectedData: {
      city: '',
      region: '',
      year: '',
      course: '',
    },
  }),
  watch: {
    search() {
      this.fetchCities();
    },
  },
  methods: {
    finishQuize() {
      this.isPopupFlag = false;
      localStorage.removeItem('popupShort');
      localStorage.removeItem('dontShowQuize');
    },
    getCurrentSlide() {
      if (this.currentSlide === this.modalDataB.length - 1) {
        this.isPopupFlag = false;
        localStorage.removeItem('popupShort');
        this.sendModalData();
      }
      if (this.currentSlide < this.modalDataB.length - 1) {
        this.currentSlide += 1;
      }
    },
    selectItemClickHandler(item, type) {
      this.selectedData[type] = item;
      if (type === 'city') {
        /* добавить город и регион */
        this.selectedData.city = item.value;
        this.selectedData.region = item.data.region_with_type;
      }
    },
    sendModalData() {
      this.$emit('send-modal-data', this.selectedData);
    },
    async fetchCities() {
      const response = await filterPlaces(this.search);
      this.suggestedCities = response.suggestions;
    },
  },
  computed: {
    getLabel() {
      return this.currentSlide < this.modalDataB.length - 1 ? 'Далее' : 'Супер!';
    },
    isPopupFlag: {
      get() {
        return this.popupFlag;
      },
      set(value) {
        this.$emit('togglePopup', value);
      },
    },
    slicedCards() {
      return this.cardsList.slice(0, 3);
    },
    disableButton() {
      if (this.currentSlide === 0) {
        return !this.selectedData.city;
      }
      if (this.currentSlide === 1) {
        return !this.selectedData.year;
      }
      if (this.currentSlide === 2) {
        return !this.selectedData.course;
      }
      return false;
    },
  },
};
</script>
