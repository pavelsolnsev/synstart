<template>
  <div class="login">
    <div class="login__box">
      <SLoader />
      <h1 class="login__title">Анализируем данные. Подождите совсем чуть-чуть.</h1>
    </div>
  </div>
</template>

<script></script>
<style scoped lang="scss">
.login {
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  width: 100vw;
  height: 100vh;
  padding: 0 0.938rem;
  h1.login__title {
    color: var(--a-color_text);
    text-align: center;
    @media (max-width: 991px) {
      font-size: 1.5rem;
    }
  }
  .preloader {
    position: relative;
    min-width: unset;
    min-height: unset;
  }
  &__box {
    position: relative;
    z-index: 9001;
    margin: auto;
  }
}
</style>
