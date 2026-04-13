<template>
  <section class="s-account-chart">
    <div id="s-account-chart__row" class="s-account-chart__row">
      <h2 class="s-account-chart__title">Карта интересов</h2>
      <AStartNote
        v-if="noteData && noteData.show"
        :class="['s-account-chart__note', { active: noteData.animate }]"
        text="Проходи тесты, и карта будет подстраиваться под тебя"
        @closeNote="closeNote"
      />
    </div>
    <swiper class="s-account-chart__slider" :options="swiperOption">
      <swiper-slide class="s-account-chart__graph">
        <div class="s-account-chart__graph-box">
          <line-chart :key="id" :chartData="chartData" :options="chartOptions" />
        </div>
      </swiper-slide>
      <div class="swiper-scrollbar" slot="scrollbar"></div>
    </swiper>

    <nuxt-link to="/industry">
      <AButton class="s-account-chart__button" label="Индустрии" bgColor="custom" size="large" />
    </nuxt-link>
  </section>
</template>

<script>
import { Bar } from 'vue-chartjs';
import './s_account_chart.scss';
import { AButton } from '@cwespb/synergyui';
import AStartNote from '~/components/_ui/a_start_note/a_start_note';

export default {
  name: 's-account-chart',
  mixins: [Bar],
  components: {
    AButton,
    AStartNote,
  },
  data: () => ({
    title: 'О проекте',
    tabletBreakPoint: 1199,
    mobileBreakPoint: 768,
    radarFontSize: 12,
    windowWidth: null,
    noteData: null,
    swiperOption: {
      slidesPerView: 'auto',
      freeMode: true,
      speed: 500,
      scrollbar: {
        el: '.swiper-scrollbar',
        draggable: true,
        dragSize: 16,
        snapOnRelease: false,
      },
    },
    chartData: {
      labels: [
        ['Информационные', 'технологии'],
        ['Креативные', 'индустрии'],
        ['Образование'],
        ['Медицина', ' и здоровье'],
        ['Право', ' и безопасность'],
        ['Промышленное', ' производство'],
        ['Индустрии', 'сервиса'],
        ['Энергетика'],
        ['Финансы', ' и бизнес'],
        ['Транспорт', ' и логистика'],
        ['Государственное', ' управление'],
        ['Наука,', 'и технологии'],
        ['Маркетинг', ' и торговля'],
        ['Сельское хозяйство'],
        ['Строительство', 'и архитектура'],
      ],
      datasets: [
        {
          label: 'label1',
          backgroundColor: 'rgba(255, 0, 64, 0.24)',
          borderWidth: 2,
          borderColor: '#FF0040',
          pointBackgroundColor: '#FF0040',
          pointBorderColor: '#fff',
          pointBorderWidth: 1,
          radius: 4,
          data: [7, 4.2, 5, 7, 3, 2.1, 1.1, 1, 1.1, 1.3, 6, 4.2, 3.8, 4, 5.5],
          notes: ['I am pretty happy', 'I am isolated', 'none', 'none', 'none', 'none', 'none', 'none'],
        },
      ],
    },
    chartOptions: {
      responsive: true,
      maintainAspectRatio: true,
      legend: { display: false },
      layout: { padding: 10 },
      tooltips: { enabled: false },
      scale: {
        ticks: {
          min: 0,
          max: 10,
          stepSize: 1,
          display: false,
        },
        pointLabels: {
          fontSize: 12,
          fontFamily: 'TT Norms',
        },
      },
      hover: { animationDuration: 0 },
      animation: {
        duration: 0,
        onComplete() {
          const roundSquare = (x, y, w, h, r) => {
            const rLink = r;
            const xLink = x - w / 2;
            const yLink = y - h / 2;
            const $this = this.chart.ctx;
            $this.beginPath();
            $this.moveTo(xLink + rLink, yLink);
            $this.arcTo(xLink + w, yLink, xLink + w, yLink + h, rLink);
            $this.arcTo(xLink + w, yLink + h, x, yLink + h, rLink);
            $this.arcTo(xLink, yLink + h, xLink, yLink, rLink);
            $this.arcTo(xLink, yLink, xLink + w, yLink, rLink);
            $this.closePath();
            $this.fillStyle = '#fff';
            $this.fill();
            $this.strokeStyle = '#707C8B';
            $this.stroke();
          };

          for (let i = 0; i < 100; i += 1) {
            // eslint-disable-next-line max-len
            const pointLabelPosition = this.scale.getPointPosition(
              i,
              this.scale.getDistanceFromCenterForValue(this.scale.max),
            );
            roundSquare(pointLabelPosition.x, pointLabelPosition.y, 7, 7, 2);
          }
        },
      },
    },
    id: 1,
    max: 0,
  }),
  props: {
    cardsList: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  methods: {
    getIndustry() {
      const ratings = [];
      const labels = [];

      this.cardsList.forEach((industry) => {
        const arr = [];
        arr.push(industry.name.split(' ', 1).toString(), industry.name.split(' ').slice(1).join(' '));
        ratings.push(industry.rating);
        labels.push(arr);
      });

      this.chartData.labels = labels;
      this.chartData.datasets[0].data = ratings;
      this.id += this.id;
    },
    noteElemObserve([{ isIntersecting }]) {
      if (isIntersecting) {
        this.noteData.animate = true;
        localStorage.setItem('account-chart-note', JSON.stringify(this.noteData));
      }
    },
    setObserve() {
      const target = document.querySelector('#s-account-chart__row');
      const observer = new IntersectionObserver(this.noteElemObserve);
      observer.observe(target);
    },
    closeNote() {
      this.noteData.show = false;
      localStorage.setItem('account-chart-note', JSON.stringify(this.noteData));
    },
  },

  mounted() {
    const noteDataFromStorage = JSON.parse(localStorage.getItem('account-chart-note'));
    this.noteData = noteDataFromStorage || { animate: false, show: true };
    if (window.innerWidth >= this.tabletBreakPoint) this.radarFontSize = 12;
    if (window.innerWidth < this.tabletBreakPoint) this.radarFontSize = 10;
    if (window.innerWidth < this.mobileBreakPoint) this.radarFontSize = 12;
    this.$set(this.chartOptions.scale.pointLabels, 'fontSize', this.radarFontSize);

    this.getIndustry();
    this.setObserve();
  },
};
</script>
