<template>
  <section class="s-industry-video" v-if="isShow">
    <div class="s-industry-video__frame-wrap" v-if="industry.videoUrl || profession.video_url">
      <iframe
        class="s-industry-video__frame"
        :src="industry.videoUrl || profession.video_url"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>
    <div v-else-if="industry.videoImageURL || profession.videoImageURL" class="s-industry-video__image">
      <img :src="industry.videoImageURL || profession.videoImageURL" alt="img" />
    </div>
  </section>
</template>

<script>
import './s_industry_video.scss';

export default {
  name: 's-industry-video',

  data() {
    return {};
  },

  props: {
    industry: {
      type: Object,
      default() {
        return {};
      },
    },
    profession: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  computed: {
    isShow() {
      return (
        this.industry?.videoUrl
        || this.profession?.video_url
        || this.industry?.videoImageURL
        || this.profession?.videoImageURL
      );
    },
  },
};
</script>
