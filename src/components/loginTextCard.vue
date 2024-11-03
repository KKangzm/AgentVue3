<template>
  <div class="card">
    <div class="logo">
      <img src="@/assets/figure/logo.png" class="logo-img" />
    </div>
    <slot></slot>
  </div>
</template>
  
<script lang="ts">
  export default {
    name: "loginTextCard",
  };
</script>
  
<style scoped>
  .card {
    position: absolute;       
    top: 50%;                
    left: 50%;               
    transform: translate(-50%, -50%); 
    width: 100%;               
    height: 100%;              
    padding: 1.5rem;
    background-color: #35356b;
    border-radius: 40px;
    border: 5px solid rgba(255, 255, 255, 0.05);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  
  .logo {
    display: flex;
    justify-content: center;
    margin-bottom: 1.5rem;
  }
  
  .logo-img {
    height: 4rem;
    width: auto;
  }
</style>