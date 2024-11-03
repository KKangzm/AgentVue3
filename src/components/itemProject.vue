<template>
    <div>
      <!-- 渲染文字标题 -->
      <div v-if="type === 'title'" class="title">{{ title }}</div>
  
      <!-- 渲染卡片 -->
      <div v-else-if="type === 'card'" class="card" @mouseover="hover = true" @mouseleave="hover = false">
        <div class="left-text">{{ leftText }}</div>
        <div class="right-content">
          <!-- 判断是否是悬停状态 -->
          <div v-if="!hover" class="right-text">{{ rightText }}</div>
          <div v-else class="button-group">
            <img
              :src="changeButton1"
              @mouseover="rightHover1 = true"
              @mouseleave="rightHover1 = false"
              @click="clickButton(1)"
            />
            <img
              :src="changeButton2"
              @mouseover="rightHover2 = true"
              @mouseleave="rightHover2 = false"
              @click="clickButton(2)"
            />
            <img
              :src="changeButton3"
              @mouseover="rightHover3 = true"
              @mouseleave="rightHover3 = false"
              @click="clickButton(3)"
            />
          </div>
        </div>
      </div>
    </div>
</template>
  
<script lang="ts">
  import { defineComponent, ref, type PropType, computed } from 'vue';
  
  export default defineComponent({
    name: 'itemProject',
    props: {
      type: {
        type: String as PropType<'title' | 'card'>,
        required: true,
      },
      title: {
        type: String,
        default: '',
      },
      leftText: {
        type: String,
        default: '',
      },
      rightText: {
        type: String,
        default: '',
      },
    },
    methods: {
      clickButton(buttonIndex: number){
        // 处理按钮点击事件

      }
    },
    setup() {
      const hover = ref(false);
      const rightHover1 = ref(false);
      const rightHover2 = ref(false);
      const rightHover3 = ref(false);
  
      const changeButton1 = computed(() => {
            if (rightHover1.value) return new URL('@/assets/figure/btn/like_hov.png', import.meta.url).href;
            return new URL('@/assets/figure/btn/like_nml.png', import.meta.url).href;
      });
      const changeButton2 = computed(() => {
            if (rightHover2.value) return new URL('@/assets/figure/btn/rename_hov.png', import.meta.url).href;
            return new URL('@/assets/figure/btn/rename_nml.png', import.meta.url).href;
      });
      const changeButton3 = computed(() => {
            if (rightHover3.value) return new URL('@/assets/figure/btn/delete_hov.png', import.meta.url).href;
            return new URL('@/assets/figure/btn/delete_nml.png', import.meta.url).href;
      });

      return {
        hover,
        changeButton1,
        changeButton2,
        changeButton3,
        rightHover1,
        rightHover2,
        rightHover3
      };
    },
  });
</script>
  
 <style scoped>
  .title {
    display: flex;
    text-align: left;
    align-items: center;
    height: 60px;
    font-size: 32px;
    font-weight: bold;
    margin: 10px 0;
    color: rgba(255, 255, 255, 0.8);
  }
  
  .card {
    display: flex;
    justify-content: space-between;
    flex-direction: row;
    background-color: #2C2B57;
    margin: 10px 0;
    padding: 20px;
    border-radius: 20px;
    color: rgba(255, 255, 255, 0.7);
  }

  .card:hover {
    background-color: #6354F9;
  }
  
  .left-text {
    flex: 1;
    font-size: 20px;
    font-weight: bold;
  }
  
  .right-content {
    flex: 1;
    display: flex;
    justify-content: flex-end;
  }
  
  .right-text {
    display: block;
    font-size: 20px;
  }
  
  .button-group {
    display: flex;
    gap: 10px;
  }
  
  img {
    width: 24px;
    height: 24px;
    cursor: pointer;
  }
</style>  