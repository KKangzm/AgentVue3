<template>
    <div class="container">
      <!-- 上方的div，展示文字或图片 -->
      <div class="top-div">
        <p>{{ text }}</p>
      </div>
  
      <!-- 下方的div，左侧按钮是图片加文字，右侧按钮是图片 -->
      <div class="bottom-div">
        <!-- 左侧按钮，包含图片和文字 -->
        <button 
            class="left-button"
            @mouseover="leftHover = true"
            @mouseleave="leftHover = false"
            @click="leftButtonClick"
            >
                <img :src="changeButtonLeft" class="button-image" />
                <span>复制</span>
        </button>
  
        <!-- 右侧按钮，只有图片 -->
        <button 
            class="right-button"
            @mouseover="rightHover = true"
            @mouseleave="rightHover = false"
            @click="rightButtonClick" 
            >
                <img :src="changeButtonRight" class="button-image" />
        </button>
      </div>
    </div>
</template>
  
<script lang="ts">
  import { defineComponent, ref, computed } from 'vue';
  
  export default defineComponent({
    name: 'itemLikeContent',
    props: {
      text: {
        type: String,
        default: ''
      }
    },
    methods: {
      leftButtonClick() {
        console.log('左侧按钮点击');
      },
      rightButtonClick() {
        console.log('右侧按钮点击');
      }
    },
    setup() {
        const leftHover = ref(false);
        const rightHover = ref(false);

        const changeButtonLeft = computed(() => {
            if (leftHover.value) return new URL('@/assets/figure/btn/copy_hov.png', import.meta.url).href;
            return new URL('@/assets/figure/btn/copy_nml.png', import.meta.url).href;
        });
        const changeButtonRight = computed(() => {
            if (rightHover.value) return new URL('@/assets/figure/btn/delete_hov.png', import.meta.url).href;
            return new URL('@/assets/figure/btn/delete_nml.png', import.meta.url).href;
        });

        return {
          leftHover,
          rightHover,
          changeButtonLeft,
          changeButtonRight
        }
    }
  });
</script>
  
<style scoped>
  .container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 85%;
    height: auto;
    background-color: #433E96;
    border-radius: 20px;
    margin-bottom: 20px;
    padding: 0 20px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  }
  
  .top-div {
    flex-grow: 1;
    font-size: 16px;
    color: rgba(255, 255, 255, 0.7);
  }
  
  .image-container {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .bottom-div {
    display: flex;
    justify-content: space-between;
  }
  
  button {
    display: flex;
    align-items: center;
    padding: 10px 0px;
    border: none;
    border-radius: 5px;
    background-color: #433E96;
    color: rgba(255, 255, 255, 0.7);
    cursor: pointer;
  }
  
  .left-button {
    margin-right: auto;
    display: flex;
    align-items: center;
  }
  
  .right-button {
    margin-left: auto;
  }
  
  .button-image {
    width: 24px;
    height: 24px;
    margin-right: 8px;
  }
</style>  