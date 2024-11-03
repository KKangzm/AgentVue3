<template>
    <div v-if="isVisible" class="modal-overlay">
        <div class="modal-content">
            <div class="modal-header">
                <input
                v-model="searchQuery"
                type="text"
                placeholder="搜索..."
                class="search-input"
                />
            </div>
            <div class="modal-body">
                <!-- 项目展示 -->
                <div v-if="infoType === 'project'" class="info-box1">

                  <div v-for="(component, index) in components" :key="index">
                    <itemProject
                      v-if="component.type === 'title'"
                      num="0"
                      :type="component.type"
                      :title="component.title"
                    />
                    <itemProject
                      v-else-if="component.type === 'card'"
                      :type="component.type"
                      num="0"
                      :leftText="component.leftText"
                      :rightText="component.rightText"
                    />
                  </div>
                </div>

                <!-- 收藏展示 -->
                <div v-else-if="infoType === 'like'" class="info-box2">
                  <div class="div-p" :class="{ expanded: showP }"  @click="toggleExpand(1)">
                    <div v-if="showP" class="expanded-content">
                      <div class="item-box" v-for="(component, index) in components" :key="index">
                        <itemLikeText
                          v-if="component.type === 'text' && component.num === 1"
                          :type="component.type"
                          :text="component.text"
                        />
                      </div>
                    </div>
                    <div v-else class="no-expanded-content">
                      <div class="text">P</div>
                    </div>
                  </div>

                  <div class="div-d" :class="{ expanded: showD }"  @click="toggleExpand(2)">
                    <div v-if="showD" class="expanded-content">
                      <div class="item-box" v-for="(component, index) in components" :key="index">
                        <itemLikeText
                          v-if="component.type === 'text' && component.num === 2"
                          num="2"
                          :type="component.type"
                          :text="component.text"
                        />
                      </div>
                    </div>
                    <div v-else class="no-expanded-content">
                      <div class="text">D</div>
                    </div>
                  </div>

                  <div class="div-t" :class="{ expanded: showT }"  @click="toggleExpand(3)">
                    <div v-if="showT" class="expanded-content">
                      <div class="item-box" v-for="(component, index) in components" :key="index">
                        <itemLikeText
                          v-if="component.type === 'text' && component.num === 3"
                          num="3"
                          :type="component.type"
                          :text="component.text"
                        />
                      </div>
                    </div>
                    <div v-else class="no-expanded-content">
                      <div class="text">T</div>
                    </div>
                  </div>

                  <div class="div-m" :class="{ expanded: showM }"  @click="toggleExpand(4)">
                    <div v-if="showM" class="expanded-content">
                      <div class="item-box" v-for="(component, index) in components" :key="index">
                        <itemLikeText
                          v-if="component.type === 'text' && component.num === 4"
                          num="4"
                          :type="component.type"
                          :text="component.text"
                        />
                      </div>
                    </div>
                    <div v-else class="no-expanded-content">
                      <div class="text">M</div>
                    </div>
                  </div>

                </div>
            </div>
        </div>
        <button 
            class="close-button"
            @mouseover="closeHover = true"
            @mouseleave="closeHover = false"
            @mousedown="closeClicked = true"
            @mouseup="closeClicked = false"
            @click="closeModal"
        >
            <img :src="getCloseIconSrc">
        </button>
    </div>
</template>
  
<script lang="ts">
  import { defineComponent, ref, computed } from 'vue';
  import itemProject from './itemProject.vue';
  import itemLikeText from './itemLikeText.vue';

  // 定义组件的类型
  export interface titleComponent {
    type: 'title';
    num: number;
    title: string;
  }

  export interface cardComponent {
    type: 'card';
    num: number;
    leftText: string;
    rightText: string;
  }

  export interface likeTextComponent {
    type: 'text';
    num: number;
    text: string;
  }

  type ComponentType = titleComponent | cardComponent | likeTextComponent;
  
  export default defineComponent({
    name: 'screenModal',
    components: {
      itemProject,
      itemLikeText,
    },
    props: {
      isVisible: {
        type: Boolean,
        required: true,
      },
      infoType: {
        type: String,
        required: true,
      },
    },
    setup(_props, { emit }) {
      const searchQuery = ref('');
      const closeHover = ref(false);
      const closeClicked = ref(false);
      const showP = ref(true);
      const showD = ref(false);
      const showT = ref(false);
      const showM = ref(false);
      
      // 切换div展开状态
      const toggleExpand = (index: number) => {
        switch (index) {
          case 1:
            showP.value = true;
            showD.value = false;
            showT.value = false;
            showM.value = false;
            break;
          case 2:
            showP.value = false;
            showD.value = true;
            showT.value = false;
            showM.value = false;
            break;
          case 3:
            showP.value = false;
            showD.value = false;
            showT.value = true;
            showM.value = false;
            break;
          case 4:
            showP.value = false;
            showD.value = false;
            showT.value = false;
            showM.value = true;
            break;
        }
      };
  
      const closeModal = () => {
        emit('close'); // 向父组件发出关闭事件
      };

      const components = ref<ComponentType[]>([]);

      // 添加组件函数，接收外部传递的参数
      const addProject = (type: 'title' | 'card', text1: string, text2?: string) => {
        if (type === 'title') {
          components.value.push({ type: 'title', num: 0, title: text1 });
        } else if (type === 'card') {
          components.value.push({ type: 'card', num: 0, leftText: text1, rightText: text2 || '' });
        }
      };

      const addLikeText = (type: 'text' | 'image', targetIndex: number, text1?: string, imageSrc?: string) => {
        if (type === 'text')
        {
          components.value.push({ type: 'text', num: targetIndex, text: text1 || '' });
        } else if (type === 'image') {

        }
      }

      const getCloseIconSrc = computed(() => {
            if (closeClicked.value) return new URL('@/assets/figure/btn/close_pre.png', import.meta.url).href;
            if (closeHover.value) return new URL('@/assets/figure/btn/close_hov.png', import.meta.url).href;
            return new URL('@/assets/figure/btn/close_nml.png', import.meta.url).href;
      });
  
      return {
        searchQuery,
        closeModal,
        getCloseIconSrc,
        closeHover,
        closeClicked,
        components,
        addProject,
        addLikeText,
        toggleExpand,
        showP,
        showD,
        showT,
        showM,
      };
    },
  });
</script>
  
<style scoped>
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.75); /* 70%透明度的黑色遮罩 */
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }
  
  .modal-content {
    width: 70%;
    height: 100%;
    padding: 20px;
    max-width: 1080px;
    margin: 100px auto 0px auto;
  }
  
  .modal-header {
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 40px;
  }

  .div-item {
    width: 100px;
    padding: 10px;
    text-align: center;
    border: 1px solid #ccc;
    cursor: pointer;
  }

  .expanded-content {
    margin-top: 10px;
  }

  .text {
    font-size: 16px;
    font-weight: bold;
  }
  
  .search-input {
    padding: 8px 24px 8px 60px;
    width: 80%;
    height: 100%;
    background-color: #35356B;
    border: 0px;
    border-radius: 50px;
    background-image: url('../assets/figure/search.png');
    background-repeat: no-repeat;
    background-position: 20px center;
    background-size: 28px 28px;
  }

  .modal-header input {
    color: rgba(255, 255, 255, 0.7);
    font-size: 18px;
  }

  .modal-header input:focus {
    outline: none;
  }
  
  .close-button {
    display: flex;
    width: 50px;
    height: 50px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    margin-top: 50px;
    margin-bottom: auto;
    transform: translate(-150px, 0px);
  }

  .close-button img {
    width: 100%; 
    height: 100%;
  }
  
  .modal-body {
    padding: 20px;
    height: 80%;
  }
  
  .info-box1 {
    height: 95%;
    font-size: 16px;
    padding-right: 10px;
    overflow-y: scroll;
  }

  .info-box1::-webkit-scrollbar {
    width: 8px; /* 设置滚动条的宽度 */
  }

  .info-box1::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3); /* 滚动条的颜色 */
    border-radius: 10px; /* 圆角 */
  }

  .info-box1::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0); /* 滚动条轨道的背景色 */
  }

  .info-box2 {
    width: 100%;
    height: 100%;
    font-size: 20px;
    color: rgba(255, 255, 255, 0.7);
    display: flex;
  }

  .div-p {
    background-color: #35356B;
    width: 8%;
    cursor: pointer;
    border-radius: 20px;
    margin: 5px;
    margin-bottom: 80px
  }

  .div-d {
    background-color: #35356B;
    width: 8%;
    scrollbar-gutter: stable both-edges;
    cursor: pointer;
    border-radius: 20px;
    margin: 5px;
    margin-bottom: 80px
  }

  .div-t {
    background-color: #35356B;
    width: 8%;
    cursor: pointer;
    border-radius: 20px;
    margin: 5px;
    margin-bottom: 80px
  }

  .div-m {
    background-color: #35356B;
    width: 8%;
    cursor: pointer;
    border-radius: 20px;
    margin: 5px;
    margin-bottom: 80px
  }

  .div-p::-webkit-scrollbar {
    width: 8px; /* 设置滚动条的宽度 */
  }

  .div-p::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3); /* 滚动条的颜色 */
    border-radius: 10px; /* 圆角 */
  }

  .div-p::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0); /* 滚动条轨道的背景色 */
  }

  .div-d::-webkit-scrollbar {
    width: 8px; /* 设置滚动条的宽度 */
  }

  .div-d::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3); /* 滚动条的颜色 */
    border-radius: 10px; /* 圆角 */
  }

  .div-d::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0); /* 滚动条轨道的背景色 */
  }

  .div-t::-webkit-scrollbar {
    width: 8px; /* 设置滚动条的宽度 */
  }

  .div-t::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3); /* 滚动条的颜色 */
    border-radius: 10px; /* 圆角 */
  }

  .div-t::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0); /* 滚动条轨道的背景色 */
  }

  .div-m::-webkit-scrollbar {
    width: 8px; /* 设置滚动条的宽度 */
  }

  .div-m::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3); /* 滚动条的颜色 */
    border-radius: 10px; /* 圆角 */
  }

  .div-m::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0); /* 滚动条轨道的背景色 */
  }

  .div-p.expanded {
    background-color: #6354F9;
    width: 76%;
    overflow-y: scroll;
  }

  .div-d.expanded {
    background-color: #6354F9;
    width: 76%;
    overflow-y: scroll;
  }

  .div-t.expanded {
    background-color: #6354F9;
    width: 76%;
    overflow-y: scroll;
  }

  .div-m.expanded {
    background-color: #6354F9;
    width: 76%;
    overflow-y: scroll;
  }

  .expanded-content {
    margin-top: 30px;
  }

  .item-box {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .no-expanded-content {
    margin: 0;
    height: 100%;
  }

  .no-expanded-content div {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 24px;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.3);
  }

  .no-expanded-content:hover div {
    color: rgba(255, 255, 255, 0.7);
  }

</style>  