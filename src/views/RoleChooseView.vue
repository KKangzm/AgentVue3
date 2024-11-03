<template>
  <div class="role-choose-page">
    <div class="header">
      <p>选择一个你擅长的角色吧！</p>
    </div>
    <div class="content">
      <roleCard
        textTop1="策划"
        textTop2="Game Planning"
        textMiddle="主要负责游戏的创意构思、系统设计、故事情节、角色设定等"
        imageSrc="./src/assets/figure/P.png"
        :componentId="1"
        @chooseClick="handleChooseClick" 
      />

      <roleCard
        textTop1="美术"
        textTop2="Game Designer"
        textMiddle="主要负责创造游戏的视觉元素"
        imageSrc="./src/assets/figure/D.png"
        :componentId="2"
        @chooseClick="handleChooseClick" 
      />

      <roleCard
        textTop1="程序"
        textTop2="Game Technician"
        textMiddle="主要负责游戏功能的技术实现"
        imageSrc="./src/assets/figure/T.png"
        :componentId="3"
        @chooseClick="handleChooseClick" 
      />

      <roleCard
        textTop1="发行"
        textTop2="Game Marketer"
        textMiddle="主要负责游戏的市场推广和销售"
        imageSrc="./src/assets/figure/M.png"
        :componentId="4"
        @chooseClick="handleChooseClick" 
      />
    </div>
    <div class="footer">
      <button @click="handleFooterButtonClick">都不擅长</button>
    </div>
  </div>
</template>

<script lang="ts">
  import { defineComponent } from 'vue';
  import roleCard from '../components/roleCard.vue';
  import { useRouter } from 'vue-router';
  
  export default defineComponent({
    name: 'roleChooseView',
    components: {
        roleCard
    },
    setup() {
      const router = useRouter(); // 获取路由实例

      const handleFooterButtonClick = () => {
        // alert('底部按钮被点击!');
        router.push({ name: 'homeView', params: { type: 'Me' } });
      };

      const handleChooseClick = (componentId: number) => {
        // 这里可以根据需要添加不同的效果，比如调用不同的函数或改变其他状态
        switch (componentId) {
          case 1:
            // alert('策划被点击!');
            router.push({ name: 'homeView', params: { type: 'P' } });
            break;
          case 2:
            // alert('美术被点击!');
            router.push({ name: 'homeView', params: { type: 'D' } });
            break;
          case 3:
            // alert('程序被点击!');
            router.push({ name: 'homeView', params: { type: 'T' } });
            break;
          case 4:
            // alert('发行被点击!');
            router.push({ name: 'homeView', params: { type: 'M' } });
            break;
        }
      };

      return {
        handleFooterButtonClick,
        handleChooseClick
      };
    }
  });
</script>
  
<style scoped>
  .role-choose-page {
    background-image: url('../assets/figure/bg.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin: 0;
    padding: 0;
    height: 100vh;
    width: 100vw;
  }
  
  .header {
    display: grid;
    place-items: center;
    background-color: #2C2B57;
    border-radius: 40px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    margin-bottom: 36px;
    color: rgba(255, 255, 255, 0.7);
    width: 900px;
    height: 100px;
  }
  
  .content {
    display: flex;
    justify-content: space-between;
    gap: 20px;
    width: 100%;
    max-width: 1200px;
  }
  
  .footer {
    text-align: center;
    margin-top: 36px;
  }
  
  .footer button {
    background-color: rgba(255, 255, 255, 0.05);
    border: 2px solid rgba(255, 255, 255, 0.15);
    border-radius: 40px;
    width: 200px;
    height: 60px;
    font-size: 20px;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.5);
    cursor: pointer;
  }

  .footer button:hover {
    background-color: rgba(255, 255, 255, 0.15);
  }
</style>