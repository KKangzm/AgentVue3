<template>
    <div class="login-page">
      <div class="login-container">
        <loginTextCard>
          <template v-slot:default>
            <!-- 用户名输入框 -->
            <loginText
              label="Name"
              placeholder="请输入用户名"
              icon="./src/assets/figure/name.png"
              type="text"
            />

            <!-- 电话号码输入框 -->
            <loginText
              label="Phone"
              placeholder="请输入电话号码"
              icon="./src/assets/figure/phone.png"
              type="text"
            />

            <!-- 密码输入框 -->
            <loginText
              label="Password"
              placeholder="请输入密码"
              icon="./src/assets/figure/codeNoSee.png"
              type="password"
            />

            <!-- 短信验证码输入框 -->
            <loginText
              label="Code"
              placeholder="请输入验证码"
              type="verification"
              buttonText="获取验证码"
            />
  
            <!-- 登录按钮 -->
            <div class="login-actions">
              <div class="login-prompt">
                <span>已有账号，</span>
                <a href="#" @click.prevent="handleLoginClick" class="login-link">登录</a>
              </div>
              <button @click="login" class="login-btn"> 登录 </button>
            </div>
          </template>
        </loginTextCard>
      </div>
    </div>
</template>
  
<script lang="ts">
  import { ref } from 'vue';
  import loginTextCard from '../components/loginTextCard.vue';
  import loginText from '../components/loginText.vue';
  import { useRouter } from 'vue-router';
  
  export default {
    name: 'loginNewView',
    components: {
      loginTextCard,
      loginText
    },
    setup() {
      const username = ref('kkang');
      const phone = ref('18523720120');
      const password = ref('777');
      const smsCode = ref('777');
      const router = useRouter(); // 获取路由实例
  
      const sendSMSCode = () => {
        // 发送验证码的逻辑
        alert('验证码已发送');
      };
  
      const login = () => {
        if (username.value && phone.value && password.value && smsCode.value) {
          // alert(`登录成功，用户名：${username.value}`);
          router.push('/askYesView');
        } else {
          // alert('请完整填写表单信息');
          router.push('/askYesView');
        }
      };

      const handleLoginClick = () => {
        // 已有账号登录
        router.push('/login');
      };
  
      return {
        username,
        phone,
        password,
        smsCode,
        login,
        handleLoginClick
      };
    }
  };
</script>
  
<style scoped>
  .login-page {
    background-image: url('../assets/figure/bg.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0;
    padding: 0;
    height: 100vh;
    width: 100vw;
  }
  
  .login-container {
    width: 400px;
    height: 600px;
    position: relative;
  }
  
  .login-title {
    color: #ffffff;
    text-align: center;
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 1rem;
  }
  
  .input-group {
    margin-bottom: 1rem;
  }
  
  .input-label {
    display: block;
    color: #ffffff;
    font-weight: bold;
    margin-bottom: 0.5rem;
  }
  
  .input-field {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    outline: none;
    transition: all 0.2s ease;
  }
  
  .input-field:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
  }
  
  .flex {
    display: flex;
  }
  
  .login-actions {
    margin-top: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
  }
  
  .login-btn {
    width: 200px;
    height: 60px;
    background-color: #6354F9;
    color: white;
    font-weight: bold;
    font-size: 32px;
    padding: 0.5rem;
    border-radius: 10rem;
    border: none;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }
  
  .login-btn:hover {
    background-color: #8175FF;
  }

  .login-prompt {
    color: rgba(255, 255, 255, 0.5);
    margin-bottom: 8px;
  }

  .login-link {
    color: #8378fa; 
    cursor: pointer; 
  }
</style>