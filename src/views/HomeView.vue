<template>
  <div class="flex-container">
    <!-- 左侧 div -->
    <div class="left-container">
      <div class="card">
        <button 
          class="image-button" 
          @mouseover="hoverIndex = 0" 
          @mouseleave="hoverIndex = -1" 
          @click="selectButton(0)"
        >
          <img :src="getImageSrc(0)"/>
        </button>
        <button 
          class="image-button" 
          @mouseover="hoverIndex = 1" 
          @mouseleave="hoverIndex = -1" 
          @click="selectButton(1)"
        >
          <img :src="getImageSrc(1)"/>
        </button>
        <button 
          class="image-button" 
          @mouseover="hoverIndex = 2" 
          @mouseleave="hoverIndex = -1" 
          @click="selectButton(2)"
        >
          <img :src="getImageSrc(2)"/>
        </button>

        <accountCard
          v-if="showLogoutComponent"
          :phoneNumber="'18523720120'"
          ref="logoutComponentRef"
          class="logout-component"
        />
      </div>
    </div>

    <!-- 项目、收藏弹窗 -->
    <screenModal
      v-if="isModalVisible"
      ref="screenModalRef"
      :isVisible="isModalVisible"
      :infoType="infoType"
      @close="closeModal"
    />

    <!-- 中间 div -->
    <div class="middle-container">
      <div class="tittle-box">
        <p>{{ tittle }}</p>
      </div>

      <!-- 对话div -->
      <div class="dialogue-box">
        <dialogueAnswer
          message="Hello, this is a chat message!Hello, this is a chat message!Hello, this is a chat message!Hello, this is a chat message!Hello, this is a chat message!Hello, this is a chat message!Hello, this is a chat message!Hello, this is a chat message!Hello, this is a chat message!"
        />
        <dialogueAsk :headPicNum="picType" v-for="(message, index) in chatMessages" :key="index" :message="message" />
      </div>

      <!-- 模型卡片 -->
      <div class="model-box">
        <modelBox
          :options-model="optionsModel"
          :options-num="optionsNum"
        />
      </div>

      <!-- 输入框 -->
      <div class="send-box">
        <sendBox
          placeholder="请输入"
          rightButtonType="pdf"
          :showRightIcon="true"
          @handleLeftClick="addMessage"
        />
      </div>

      <!-- 导航栏 -->
      <div class="nav-buttons">
        <navigationBtn 
          leftText="策划" 
          topRightText="F1" 
          bottomRightText="Game Planning" 
          :isSelected="isSelected1" 
          @click="selectNav1" 
        />
        <navigationBtn 
          leftText="美术" 
          topRightText="F2" 
          bottomRightText="Game Designer" 
          :isSelected="isSelected2" 
          @click="selectNav2" 
        />
        <navigationBtn 
          leftText="程序" 
          topRightText="F3" 
          bottomRightText="Game Technician" 
          :isSelected="isSelected3" 
          @click="selectNav3" 
        />
        <navigationBtn 
          leftText="发行" 
          topRightText="F4" 
          bottomRightText="Game Marketer" 
          :isSelected="isSelected4" 
          @click="selectNav4" 
        />
      </div>
    </div>

    <!-- 右侧 div -->
    <div class="right-container">
      <button 
        class="image-button-right" 
        @mouseover="rightHoverIndex = 0" 
        @mouseleave="rightHoverIndex = -1" 
        @click="selectRightButton(0)"
      >
        <img :src="getRightImageSrc(0)" alt="右侧按钮" />
      </button>
    </div>
  </div>
</template>
  
<script lang="ts">
  import { defineComponent, ref, } from 'vue';
  import navigationBtn from '../components/navigationBtn.vue';
  import sendBox from '../components/sendBox.vue';
  import dialogueAsk from '../components/dialogueAsk.vue';
  import dialogueAnswer from '../components/dialogueAnswer.vue';
  import screenModal from '@/components/screenModal.vue';
  import accountCard from '@/components/accountCard.vue';
  import modelBox from '@/components/modelBox.vue';
  import { useRoute } from 'vue-router';
  
  export default defineComponent({
    name: 'homeView',
    components: {
        navigationBtn,
        sendBox,
        dialogueAsk,
        dialogueAnswer,
        screenModal,
        accountCard,
        modelBox
    },
    setup() {
      const isSelected1 = ref(true);
      const isSelected2 = ref(false);
      const isSelected3 = ref(false);
      const isSelected4 = ref(false);

      const hoverIndex = ref(-1);
      const selectedIndex = ref(-1);
      const rightHoverIndex = ref(-1);
      const rightSelectedIndex = ref(-1);

      const showLogoutComponent = ref(false);
      const optionsModel = ['Stable Diffusion X', 'Stable Diffusion XL'];
      const optionsNum = ['1', '2', '3', '4'];

      const tittle = ref('项目1');

      const route = useRoute();
      const picType = route.params.type as string;

      const screenModalRef = ref<InstanceType<typeof screenModal> | null>(null)

      const isModalVisible = ref(false);
      const infoType = ref('project'); // 可切换 'project' 或 'like'

      const closeModal = () => {
        isModalVisible.value = false;
      };

      const chatMessages = ref<string[]>([]); // 存储聊天气泡内容

      const addMessage = (message: string) => {
        chatMessages.value.push(message); // 将消息添加到聊天数组
      };

      // 每个按钮的图片路径
      const images = [
        {
          default: new URL('@/assets/figure/btn/my_me_nml.png', import.meta.url).href, // 按钮 1 默认
          hover: new URL('@/assets/figure/btn/my_me_hov.png', import.meta.url).href,   // 按钮 1 悬停
          selected: new URL('@/assets/figure/btn/my_me_pre.png', import.meta.url).href, // 按钮 1 选中
        },
        {
          default: new URL('@/assets/figure/btn/my_project_nml.png', import.meta.url).href, // 按钮 2 默认
          hover: new URL('@/assets/figure/btn/my_project_hov.png', import.meta.url).href,   // 按钮 2 悬停
          selected: new URL('@/assets/figure/btn/my_project_pre.png', import.meta.url).href, // 按钮 2 选中
        },
        {
          default: new URL('@/assets/figure/btn/my_like_nml.png', import.meta.url).href, // 按钮 3 默认
          hover: new URL('@/assets/figure/btn/my_like_hov.png', import.meta.url).href,   // 按钮 3 悬停
          selected: new URL('@/assets/figure/btn/my_like_pre.png', import.meta.url).href, // 按钮 3 选中
        },
      ];

      // 右侧按钮的图片路径
      const rightImage = {
        default: new URL('@/assets/figure/btn/add_nml.png', import.meta.url).href, // 右侧按钮 默认
        hover: new URL('@/assets/figure/btn/add_hov.png', import.meta.url).href,   // 右侧按钮 悬停
        selected: new URL('@/assets/figure/btn/add_pre.png', import.meta.url).href, // 右侧按钮 选中
      };

      const getImageSrc = (index: number) => {
        if (selectedIndex.value === index) {
          return images[index].selected; // 选中状态的图片
        } else if (hoverIndex.value === index) {
          return images[index].hover; // 悬停状态的图片
        }
        return images[index].default; // 默认状态的图片
      };

      const getRightImageSrc = (index: number) => {
        if (rightSelectedIndex.value === index) {
          return rightImage.selected; // 选中状态的图片
        } else if (rightHoverIndex.value === index) {
          return rightImage.hover; // 悬停状态的图片
        }
        return rightImage.default; // 默认状态的图片
      };

      // 页面左上角按钮的点击事件
      const selectButton = (index: number) => {
        selectedIndex.value = index;
        
        if(index === 0) {
          showLogoutComponent.value = !showLogoutComponent.value;
        }
        else if(index === 1) {
          isModalVisible.value = true;
          infoType.value = 'project';

          // 初始化数据
          if(screenModalRef.value) {
            screenModalRef.value.addProject('title','收藏');
            screenModalRef.value.addProject('card','项目1','10.12');
            screenModalRef.value.addProject('title','本月');
            screenModalRef.value.addProject('card','项目2','10.02');
            screenModalRef.value.addProject('card','项目3','10.01');
          }
        }
        else if(index === 2) {
          isModalVisible.value = true;
          infoType.value = 'like';

          // 初始化数据
          if(screenModalRef.value) {
            screenModalRef.value.addLikeText('text', 1, '测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试测试');
          }
        }

        // 1秒后重置选中状态
        setTimeout(() => {
          selectedIndex.value = -1; // 重置为默认状态
        }, 100);
      };

      const selectRightButton = (index: number) => {
        rightSelectedIndex.value = index;
        setTimeout(() => {
          rightSelectedIndex.value = -1; // 重置为默认状态
        }, 100);
      };
  
      const selectNav1 = () => {
        resetSelection();
        isSelected1.value = true;
      };
  
      const selectNav2 = () => {
        resetSelection();
        isSelected2.value = true;
      };
  
      const selectNav3 = () => {
        resetSelection();
        isSelected3.value = true;
      };
  
      const selectNav4 = () => {
        resetSelection();
        isSelected4.value = true;
      };
  
      const resetSelection = () => {
        isSelected1.value = false;
        isSelected2.value = false;
        isSelected3.value = false;
        isSelected4.value = false;
      };
  
      return {
        isSelected1,
        isSelected2,
        isSelected3,
        isSelected4,
        selectNav1,
        selectNav2,
        selectNav3,
        selectNav4,
        hoverIndex,
        selectedIndex,
        rightHoverIndex,
        rightSelectedIndex,
        getImageSrc,
        getRightImageSrc,
        selectButton,
        selectRightButton,
        tittle,
        isModalVisible,
        infoType,
        closeModal,
        showLogoutComponent,
        optionsModel,
        optionsNum,
        screenModalRef,
        chatMessages,
        addMessage,
        picType
      };
    },
  });
</script>

<style>
  .flex-container{
    display: flex;
    height: 100vh;
    width: 100%;
    background-color: #27264E;
  }
  
  .left-container, .middle-container, .right-container {
    width: auto;
    padding: 20px;
    display: flex;
    flex-direction: column;
  }
  
  .middle-container{
    flex: 1;
    padding: 10px 20px 0px 20px;
    display: flex;
    flex-direction: column;
    max-width: 1148px;
    margin: 0px auto;
  }

  .tittle-box{
    height: 40px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }

  .tittle-box p{
    height: 40px;
    width: 100%;
    font-size: 20px;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.2);
    line-height: 40px;
    text-align: center;
  }

  .dialogue-box{
    flex: 1;
    padding-right: 10px;
    margin-left: 104px;
    margin-right: 104px;
    margin-bottom: 20px;
    overflow-y: scroll;
  }

  .dialogue-box::-webkit-scrollbar {
    width: 8px; /* 设置滚动条的宽度 */
  }

  .dialogue-box::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3); /* 滚动条的颜色 */
    border-radius: 10px; /* 圆角 */
  }

  .dialogue-box::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0); /* 滚动条轨道的背景色 */
  }

  .send-box {
    margin-top: auto;
    margin-left: 104px;
    margin-right: 40px;
    height: auto;
  }

  .model-box {
    margin-top: auto;
    margin-bottom: 30px;
    margin-left: 104px;
    margin-right: 104px;
    height: auto;
  }

  .right-container{
    width: auto;
    padding: 20px;
    display: flex;
    flex-direction: column;
  }
  
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    background-color: #2C2B57;
    border-radius: 50px; /* 圆角 */
    gap: 0; /* 图片按钮之间的间距 */
    margin-bottom: auto; /* 将卡片推到顶部 */
    padding: 19px 0;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    z-index: 1005;
  }

  .logout-component{
    position: absolute;
    top: 0;
    left: 80px; /* 距离右侧 50px */
    z-index: 1010; /* 确保在其他组件之上 */
    padding-left: 10px;
  }
  
  .image-button {
    padding: 5px 16px;
    background-color: #ffffff00; /* 按钮背景色 */
    border: none;
    border-radius: 20px; /* 圆角 */
    cursor: pointer;
  }

  .image-button:focus {
    outline: none;
  }

  .image-button img {
    width: 40px;
  }

  .image-button-right {
    margin-top: auto;
    padding: 80px 30px;
    background-color: #ffffff00; /* 按钮背景色 */
    border: none;
  }

  .image-button-right img {
    width: 80px;
  }
  
  .nav-buttons {
    margin-top: 20px;
    display: flex;
    flex-direction: row;
    gap: 10px; /* 按钮之间的间距 */
  }
</style>