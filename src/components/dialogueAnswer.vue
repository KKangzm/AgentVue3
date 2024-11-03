<template>
    <div class="chat-bubble-container">
        <img class="avatar" src="../assets/figure/agent.png"/>
        <div class="bubble" :style="{ backgroundColor: bubbleColor }">
            <div class="content">
                <!-- 动态显示文本 -->
                <p v-if="message" class="message-text">{{ message }}</p>
                <!-- 动态显示图片 -->
                <img v-if="imageUrl" :src="imageUrl" alt="Image" class="message-image" />
                <!-- 动态显示代码 -->
                <pre v-if="code" class="message-code">
                    <code>{{ code }}</code>
                </pre>
            </div>
        </div>
    </div>
</template>
  
<script lang="ts">
import { defineComponent, type PropType } from 'vue';
  
export default defineComponent({
    name: 'dialogueAnswer',
    props: {
      message: {
        type: String as PropType<string>,
        required: false,
      },
      imageUrl: {
        type: String as PropType<string>,
        required: false,
      },
      code: {
        type: String as PropType<string>,
        required: false,
      },
      bubbleColor: {
        type: String as PropType<string>,
        default: '#323157',
      },
    },
});
</script>
  
<style scoped>
  .chat-bubble-container {
    display: flex;
    align-items: flex-top; 
    justify-content: flex-top; 
    margin-bottom: 20px;
    width: 100%;
  }
  
  .bubble {
    margin-right: 60px;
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

  .message-code {
    background-color: #1e1e1e;
    color: #dcdcdc; 
    padding: 10px; 
    border-radius: 10px; 
    font-family: 'Courier New', Courier, monospace; 
    white-space: pre-wrap; 
    margin-top: 5px; 
    max-width: 100%;
    overflow-x: auto;
  }
  
  .avatar {
    width: 48px; 
    height: 48px; 
    border-radius: 50%; 
    margin-right: 12px; 
  }
</style>