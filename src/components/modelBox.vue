<template>
    <div class="custom-component">
      <div class="left-container">
        <div class="left-item">
          <span>类型</span>
          <select v-model="selectedOption1" @change="handleChange1">
            <option v-for="option in optionsModel" :key="option" :value="option">{{ option }}</option>
          </select>
        </div>
        <div class="left-item">
          <span>数量</span>
          <select class="select-num" v-model="selectedOption2" @change="handleChange2">
            <option v-for="option in optionsNum" :key="option" :value="option">{{ option }}</option>
          </select>
        </div>
      </div>

      <div class="right-container">
        <div class="right-item">
            <div class="right-item-1">宽</div>
            <div class="right-item-2">
                <input type="text" v-model="inputValue1" placeholder="请输入宽度" />
                <span>PX</span>
            </div>
        </div>
        <div class="right-item">
            <div class="right-item-1">高</div>
            <div class="right-item-2">
                <input type="text" v-model="inputValue2" placeholder="请输入高度" />
                <span>PX</span>
            </div>
        </div>
      </div>
    </div>
</template>
  
<script lang="ts">
  import { defineComponent, ref } from 'vue';
  
  export default defineComponent({
    name: 'modelBox',
    props: {
      optionsModel: {
        type: Array as () => string[],
        required: true,
      },
      optionsNum: {
        type: Array as () => string[],
        required: true,
      },
    },
    setup() {
      const selectedOption1 = ref('Stable Diffusion XL');
      const selectedOption2 = ref('4');
      const inputValue1 = ref('1024');
      const inputValue2 = ref('1024');
  
      const handleChange1 = () => {
        // console.log(`Dropdown 1 selected: ${selectedOption1.value}`);
      };
  
      const handleChange2 = () => {
        // console.log(`Dropdown 2 selected: ${selectedOption2.value}`);
      };
  
      return {
        selectedOption1,
        selectedOption2,
        inputValue1,
        inputValue2,
        handleChange1,
        handleChange2,
      };
    },
  });
</script>
  
<style scoped>
  .custom-component {
    display: flex;
    justify-content: space-between;
    height: 60px;
    background-color: rgba(0, 0, 0, 0.16);
    border-radius: 50px;
  }
  
  .left-container,
  .right-container {
    flex: 1;
    display: flex;
    flex-direction: row;
    margin: 0 30px;
    padding: 0px;
  }

  .right-container {
    justify-content: flex-end;
  }

  .left-container span {
    font-size: 16px;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.5);
  }
  
  .left-item {
    display: flex;
    height: 100%;
    margin-right: 20px;
    align-items: center;
  }

  .right-item {
    display: flex;
    height: 100%;
    margin-left: 20px;
    align-items: center;
  }

  .right-item-1 {
    margin-right: 10px;
    font-size: 16px;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.5);
  }

  .right-item-2 {
    background-color: #2C2B57;
    border-radius: 30px;
    padding-right: 10px;
  }

  .right-item-2 span {
    font-size: 12px;
    font-weight: bold;
    color: #6354F9;
  }
  
  select {
    appearance: none;
    text-align: center;
    width: 180px;
    height: 30px;
    margin-left: 8px;
    background-color: #2C2B57;
    border: none;
    border-radius: 30px;
    font-weight: bold;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
  }

  .select-num {
    width: 80px;
  }

  select:focus {
    outline: none;
  }

  select option {
    color: rgba(255, 255, 255, 0.5);
    border: none;
  }

  input {
    width: 80px;
    height: 30px;
    margin-left: 10px;
    background-color: #2C2B57;
    border: none;
    border-radius: 30px;
    font-weight: bold;
    font-size: 16px;
    color: rgba(255, 255, 255, 0.5);
    text-align: center;
  }

  input::placeholder {
    color: rgba(255, 255, 255, 0.3);
    font-size: 12px;
    font-weight: normal;
  }

  input:focus {
    outline: none;
  }
</style>  