<template>
  <div class="centered-container">
    <div class="card">
      <!-- 动态显示外部传入的文字 -->
      <p class="card-text">{{ cardText }}</p>
    </div>
    
    <!-- 渲染一个或两个按钮 -->
    <div v-if="hasTwoButtons" class="button-group">
      <button class="card-button-no" @click="onButtonClick1">暂时没有</button>
      <button class="card-button" @click="onButtonClick2">有点子</button>
    </div>
    <button v-else class="card-button" @click="onSingleButtonClick">开始吧</button>
  </div>
</template>
  
<script lang="ts">
  import { defineComponent, type PropType } from 'vue';
  
  export default defineComponent({
    name: 'askCard',
    props: {
      hasTwoButtons: {
        type: Boolean as PropType<boolean>,
        default: false, // 默认为单按钮样式
      },
      cardText: {
        type: String as PropType<string>,
        default: '这是卡片中的默认文字', // 默认的卡片文字
      },
      onButtonClick1: {
        type: Function as PropType<() => void>,
        required: true,
      },
      onButtonClick2: {
        type: Function as PropType<() => void>,
        required: false,
      },
      onSingleButtonClick: {
        type: Function as PropType<() => void>,
        required: false,
      }
    },
  });
</script>
  
<style scoped>
  .centered-container {
    display: flex;
    flex-direction: column; /* 子元素上下排列 */
    justify-content: center;
    align-items: center;
    height: 100vh;
  }
  
  .card {
    background-color: #35356B;
    border-radius: 40px;
    border: 5px solid rgba(255, 255, 255, 0.05);
    padding: 20px;
    width: 800px;
    text-align: center;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    margin-bottom: 20px;
  }
  
  .card-text {
    font-size: 16px;
    white-space: pre-wrap;
    color: rgba(255, 255, 255, 0.50);
  }
  
  .card-button {
    background-color: #6354F9;
    color: white;
    width: 200px;
    height: 60px;
    margin: 20px 20px;
    padding: 10px 20px;
    border: none;
    border-radius: 40px;
    cursor: pointer;
    font-size: 20px;
  }

  .card-button-no {
    background-color: rgba(255, 255, 255, 0.05);
    border: 2px solid rgba(255, 255, 255, 0.15);
    border-radius: 40px;
    width: 200px;
    height: 60px;
    margin: 20px 20px;
    padding: 10px 20px;
    font-size: 20px;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.5);
    cursor: pointer;
  }

  .card-button-no:hover {
    background-color: rgba(255, 255, 255, 0.15);
  }
  
  .card-button:hover {
    background-color: #8175FF;
  }
  
  /* 当有两个按钮时的布局 */
  .button-group {
    display: flex;
    justify-content: space-between;
  }
  
  .button-group .card-button {
    width: 200px;
    height: 60px;
    margin: 20px 20px;
  }
</style>  