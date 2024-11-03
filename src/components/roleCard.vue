<template>
  <div class="card" @mouseenter="hover = true" @mouseleave="hover = false">
    <div class="card-header">
      <div class="text-cn">{{ textTop1 }}</div>
      <div class="text-en">{{ textTop2 }}</div>
    </div>
    <div class="card-middle">
      <div>{{ textMiddle }}</div>
    </div>
    <div class="card-bottom">
      <img
        v-if="!hover"
        :src="imageSrc"
      />
      <button class="btn-select" v-else @click="handleClick"> 选择 </button>
    </div>
  </div>
</template>
  
<script lang="ts">
  import { defineComponent, ref } from 'vue';
  
  export default defineComponent({
    name: 'roleCard',
    props: {
      textTop1: {
        type: String,
        required: true
      },
      textTop2: {
        type: String,
        required: true
      },
      textMiddle: {
        type: String,
        required: true
      },
      imageSrc: {
        type: String,
        required: true
      },
      componentId: {
        type: Number,
        required: true
      }
    },
    emits: ['chooseClick'], // 声明该组件会发出 'childClick' 事件
    setup(props, { emit }) {
      const hover = ref(false);
  
      const toggleHover = () => {
        hover.value = !hover.value;
      };
  
      const handleClick = () => {
        emit('chooseClick', props.componentId); // 发出事件并传递组件的 ID
      };
  
      return {
        hover,
        handleClick
      };
    }
  });
</script>
  
<style scoped>
  .card {
    background-color: #35356B;
    border: 5px solid rgba(255, 255, 255, 0.05);
    border-radius: 40px;
    overflow: hidden;
    width: 300px;
    height: 400px;
    margin: 0 10px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }

  .card-header {
    display: flex;
    align-items: flex-end;
    padding: 16px;
    width: 84%;
  }

  .text-cn {
    font-size: 24px;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.7);
    margin-right: 10px;
  }

  .text-en {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.2);
  }

  .card-middle {
    flex-grow: 1;
    padding: 4px;
    text-align: left;
    width: 84%;
    color: rgba(255, 255, 255, 0.4);
  }

  .card-bottom {
    position: relative;
    padding: 16px;
    width: 100%;
    height: 240px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .card-bottom img {
    width: 100%;
    height: auto;
    transition: opacity 0.3s ease;
  }

  .card-bottom button {
    background-color: #6354F9;
    border: none;
    border-radius: 40px;
    width: 200px;
    height: 60px;
    font-size: 20px;
    font-weight: bold;
    color: white;
    cursor: pointer;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .btn-select:hover{
    background-color: #8175FF;
  }

  .card:hover .card-bottom button {
    opacity: 1;
  }

  .card:hover .card-bottom img {
    opacity: 0;
  }
</style>