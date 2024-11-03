<template>
    <div class="ask-page">
        <!-- 仅显示一个按钮，显示自定义文字 -->
        <askCard 
            :hasTwoButtons="false" 
            cardText=
            "暂时没有想法也没关系，先来了解一下Game Agant吧
            不过需要注意的是
            有想法、有目标才能设计出更好的游戏哦
            ！" 
            :onButtonClick1="handleButtonClick1" 
            :onSingleButtonClick="handleSingleButtonClick"
        />
    </div>
</template>
  
<script lang="ts">
    import { defineComponent } from 'vue';
    import askCard from '../components/askCard.vue';
    import { useRouter } from 'vue-router';
  
    export default defineComponent({
        name: 'askNoView',
        components: {
            askCard,
        },
        setup() {
            const router = useRouter(); // 获取路由实例

            const handleSingleButtonClick = () => {
                // alert('单个按钮被点击！');
                router.push('/roleChooseView');
            };
            const handleButtonClick1 = () => {
                // alert('按钮 1 被点击！');
            };

            return {
                handleSingleButtonClick,
                handleButtonClick1,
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