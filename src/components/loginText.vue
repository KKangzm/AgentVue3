<template>
  <div class="input-container">
    <div class="label">{{ label }}</div>
    <div class="input-wrapper">
      <input
        :type="inputType"
        :placeholder="placeholder"
        v-model="value"
        aria-label="输入框"
      />
      <div v-if="isTextType" class="icon-area">
        <img :src= "icon" class="icon" />
      </div>
      <div v-if="isPasswordType" class="icon-area" @click="togglePasswordVisibility">
        <img :src="passwordVisible ? eyeIcon : eyeOffIcon" class="icon" />
      </div>
      <button v-if="isVerificationCodeType" class="text-button" @click="handleButtonClick">
        {{ buttonText }}
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';

export default defineComponent({
  name: 'loginText',
  props: {
    label: {
      type: String,
      required: true,
    },
    placeholder: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      default: '',
    },
    buttonText: {
      type: String,
      default: '获取验证码',
    },
    type: {
      type: String as PropType<'text' | 'password' | 'verification'>,
      required: true,
    },
  },
  data() {
    return {
      value: '',
      passwordVisible: false, // 用于切换密码的可见性
    };
  },
  computed: {
    inputType() {
      return this.type === 'password' && !this.passwordVisible ? 'password' : 'text';
    },
    isTextType() {
      return this.type === 'text';
    },
    isPasswordType() {
      return this.type === 'password';
    },
    isVerificationCodeType() {
      return this.type === 'verification';
    },
    eyeIcon() {
      return "./src/assets/figure/codeSee.png";
    },
    eyeOffIcon() {
      return "./src/assets/figure/codeNoSee.png";
    },
  },
  methods: {
    togglePasswordVisibility() {
      this.passwordVisible = !this.passwordVisible;
    },
    handleButtonClick() {
      this.$emit('button-click');
      console.log('验证码按钮被点击');
      // 这里可以添加验证码请求的逻辑
    },
  },
});
</script>

<style scoped>
  .input-container {
    background-color: #2C2C5A;
    padding: 10px 16px;
    border-radius: 16px;
    width: 100%;
    box-sizing: border-box;
    margin-bottom: 15px;
  }

  .label {
    color: #7D7E89;
    margin-bottom: 5px;
    font-size: 12px;
  }

  .input-wrapper {
    display: flex;
    align-items: center;
  }

  input {
    flex: 1;
    border: none;
    border-radius: 5px;
    outline: none;
    background-color: #2C2C5A;
    color: #BFBFCD;
    font-size: 16px;
    font-weight: bold;
  }
  input::placeholder {
    color: rgba(255, 255, 255, 0.12);
    font-size: 16px;
    font-weight: lighter;
  }

  .icon-area {
    margin-left: 10px;
    cursor: pointer; /* 表示图标是可点击的 */
  }

  .icon {
    width: 24px;
    height: 24px;
  }

  .text-button {
    padding: 8px 12px;
    background-color: rgba(0, 0, 0, 0);
    color: #006DBB;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    white-space: nowrap;
  }

  .text-button:hover {
    color: #0094FF;
  }
</style>