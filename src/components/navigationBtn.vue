<template>
  <div 
    class="nav-button"
    :class="{ selected: isSelected }"
    @click="handleClick"
  >
    <div class="left-text">{{ leftText }}</div>
    <div class="right-text">
      <div class="top-right-text">{{ topRightText }}</div>
      <div class="bottom-right-text">{{ bottomRightText }}</div>
    </div>
  </div>
</template>
  
<script lang="ts">
  import { defineComponent } from 'vue';
  
  export default defineComponent({
    name: 'navigationBtn',
    props: {
      leftText: {
        type: String,
        required: true,
      },
      topRightText: {
        type: String,
        required: true,
      },
      bottomRightText: {
        type: String,
        required: true,
      },
      isSelected: {
        type: Boolean,
        default: false,
      },
    },
    setup(props, { emit }) {
      const handleClick = () => {
        emit('click');
      };

      return {
        handleClick,
      };
    },
  });
</script>
  
<style scoped>
  .nav-button {
    display: flex;
    align-items: space-between;
    padding: 20px;
    border-radius: 40px 40px 0 0; /* 上方倒角 */
    margin-top: auto; /* 默认状态顶部外边距 */
    width: 25%;
    cursor: pointer;
    transition: background-color 0.3s;
    background-color: #2C2B57;
    height: 40px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  .nav-button:hover {
    background-color: #4B4A70; /* 悬停状态颜色 */
    height: 40px;
  }
  
  .nav-button.selected {
    background-color: #35356B;
    margin-top: 0; /* 选中状态顶部外边距 */
    height: 50px;
    border-top: 5px solid rgba(255, 255, 255, 0.05); /* 描边 */
    border-left: 5px solid rgba(255, 255, 255, 0.05); /* 描边 */
    border-right: 5px solid rgba(255, 255, 255, 0.05); /* 描边 */
  }
  
  .left-text {
    font-size: 36px;
    font-weight: bold;
  }

  .right-text {
    font-size: 16px;
    display: flex;
    flex-direction: column;
    text-align: right;
    margin-left: auto;
  }

  .top-right-text {
    font-weight: bold;
    color: rgba(255, 255, 255, 0.5);
  }

  .bottom-right-text {
    font-weight: bold;
    color: rgba(255, 255, 255, 0.1);
  }

  .nav-button.selected .left-text {
    color: rgba(255, 255, 255, 0.5);
  }

  .nav-button:hover .left-text {
    color: rgba(255, 255, 255, 0.5); /* 文字悬停时的颜色 */
  }

  .nav-button .left-text {
    color: rgba(255, 255, 255, 0.10); /* 普通状态的文字颜色 */
  }
</style>