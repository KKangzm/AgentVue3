<template>
    <div class="ask-page">
      <!-- 显示两个按钮，显示自定义文字 -->
      <askCard 
        :hasTwoButtons="true" 
        cardText=
        "欢迎使用Game Agant，这是一个会帮你实现各种游戏想法的网站
        在开始之前
        你脑海中有一个想要实现的点子吗
        ？" 
        :onButtonClick1="handleButtonClick1" 
        :onButtonClick2="handleButtonClick2" 
      />
    </div>
</template>
  
<script lang="ts">
  import { defineComponent } from 'vue';
  import askCard from '../components/askCard.vue';
  import { useRouter } from 'vue-router';
  
  export default defineComponent({
    name: 'askYesView',
    components: {
        askCard,
    },
    setup() {
      const router = useRouter(); // 获取路由实例
      
      const handleButtonClick1 = () => {
        // alert('按钮 1 被点击！');
        router.push('/askNoView');
      };
      const handleButtonClick2 = () =>  {
        // alert('按钮 2 被点击！');
        router.push('/roleChooseView');
      };

      return {
        handleButtonClick1,
        handleButtonClick2,
      }
    }
  });
  </script>
  
<style>
  .ask-page {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    height: 100vh;
    background-image: url('../assets/figure/bg.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  }
</style>
  