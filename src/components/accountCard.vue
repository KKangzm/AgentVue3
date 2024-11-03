<template>
    <div class="logout-container">
      <!-- 电话号码文本 -->
      <div class="phone-number">{{ phoneNumber }}</div>
  
      <!-- 分割线 -->
      <div class="divider"></div>
  
      <!-- 退出登录按钮 -->
      <button class="logout-button" @click="handleLogout" @mouseover="isHovered = true" @mouseleave="isHovered = false">
        <span :class="{'hovered-text': isHovered}">退出登录</span>
      </button>
    </div>
</template>
  
<script lang="ts">
  import { defineComponent, ref } from 'vue';
  
  export default defineComponent({
    name: 'accountCard',
    props: {
      phoneNumber: {
        type: String,
        required: true
      }
    },
    setup() {
      const isHovered = ref(false);
  
      const handleLogout = () => {
        // 退出登录逻辑
        console.log("退出登录");
      };
  
      return {
        isHovered,
        handleLogout
      };
    }
  });
</script>
  
<style scoped>
  .logout-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16px 20px;
    background-color: #2C2B57;
    border-radius: 20px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  }
  
  /* 电话号码样式 */
  .phone-number {
    font-size: 16px;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 8px;
  }
  
  /* 分割线样式 */
  .divider {
    width: 100%;
    height: 1px;
    background-color: rgba(255, 255, 255, 0.1);
    margin-bottom: 10px;
  }
  
  /* 退出登录按钮样式 */
  .logout-button {
    background: none;
    border: none;
    font-size: 16px;
    cursor: pointer;
  }
  
  /* 悬停时改变文字颜色 */
  .logout-button .hovered-text {
    color: #FF6776; /* 鼠标悬停时文字颜色 */
  }
  
  .logout-button span {
    color: #BF556D; /* 默认文字颜色 */
  }
</style>  