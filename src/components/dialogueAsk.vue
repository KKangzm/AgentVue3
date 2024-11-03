<template>
    <div class="chat-bubble-container">
      <div class="bubble" :style="{ backgroundColor: bubbleColor }">
        <div class="content">
          <img v-if="imageUrl" :src="imageUrl" alt="Image" class="message-image" />
          <p class="message-text">{{ message }}</p>
        </div>
      </div>
      <img class="avatar" :src="getHeadIconSrc"/>
    </div>
</template>
  
<script lang="ts">
import { defineComponent, type PropType, ref, computed } from 'vue';
  
export default defineComponent({
    name: 'dialogueAsk',
    props: {
      message: {
        type: String as PropType<string>,
        required: true,
      },
      headPicNum: {
        type: String as PropType<string>,
        required: true,
      },
      imageUrl: {
        type: String as PropType<string>,
        required: false,
      },
      bubbleColor: {
        type: String as PropType<string>,
        default: '#6354F9',
      },
    },
    setup(props) {
        const headPicNum = ref('Me')

        const getHeadIconSrc = computed(() => {
          if (props.headPicNum === 'P') return new URL('@/assets/figure/headP.png', import.meta.url).href;
          else if (props.headPicNum === 'D') return new URL('@/assets/figure/headD.png', import.meta.url).href;
          else if (props.headPicNum === 'T') return new URL('@/assets/figure/headT.png', import.meta.url).href;
          else if (props.headPicNum === 'M') return new URL('@/assets/figure/headM.png', import.meta.url).href;
          return new URL('@/assets/figure/headMe.png', import.meta.url).href;
        });

        return {
          headPicNum,
          getHeadIconSrc,
        }
    }
  });
</script>
  
<style scoped>
  .chat-bubble-container {
    display: flex;
    align-items: flex-top; 
    justify-content: flex-end; 
    margin-bottom: 20px;
    width: 100%;
  }
  
  .bubble {
    margin-left: 60px;
    padding: 10px 15px; 
    border-radius: 20px; 
    color: rgba(255, 255, 255, 0.7);
    display: inline-block; 
    align-items: center; 
    flex-direction: column; 
    max-width: 772px;
  }

  .content {
    width: 100%;
    height: 100%;
    text-align: left;
  }
  
  .message-text {
    margin: 0;
    height: 100%;
    word-wrap: break-word;
  }
  
  .message-image {
    max-width: 100%; 
    border-radius: 10px; 
    margin-top: 5px; 
  }
  
  .avatar {
    width: 48px; 
    height: 48px; 
    border-radius: 50%; 
    margin-left: 12px; 
  }
</style>