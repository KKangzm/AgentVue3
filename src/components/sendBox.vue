<template>
    <div :class="['input-box', styleClass]">
        <div class="left-container">
            <input
            type="text"
            class="input-field"
            v-model="inputValue"
            :placeholder="placeholder"
            />
            <button
            class="icon-button"
            @mouseover="leftHover = true"
            @mouseleave="leftHover = false"
            @mousedown="leftClicked = true"
            @mouseup="leftClicked = false"
            @click="handleLeftClick"
            >
            <img :src="getLeftIconSrc"/>
            </button>
        </div>
        <div v-if="showRightIcon" class="right-container">
            <button
            class="icon-button"
            @mouseover="rightHover = true"
            @mouseleave="rightHover = false"
            @mousedown="rightClicked = true"
            @mouseup="rightClicked = false"
            @click="handleRightClick"
            >
                <img :src="getRightIconSrc"/>
            </button>
        </div>
    </div>
</template>

<script lang="ts">
    import { defineComponent, ref, computed } from 'vue';

    export default defineComponent({
        name: 'sendBox',
        props: {
            placeholder: {
                type: String,
                default: '请输入内容',
            },
            rightButtonType: {
                type: String,
                default: 'pdf', // 可选值: pdf, pic
            },
            showRightIcon: {
                type: Boolean,
                default: true,
            },
            styleClass: {
                type: String,
                default: '',
            },
        },
        emits: ['handleLeftClick'],
        setup(props, { emit }) {
        const inputValue = ref('');
        const leftHover = ref(false);
        const leftClicked = ref(false);
        const rightHover = ref(false);
        const rightClicked = ref(false);

        // 左侧按钮的状态判断
        const isLeftButtonDisabled = computed(() => {
            return inputValue.value.trim() === '';
        });

        // 左侧按钮的图片逻辑
        const getLeftIconSrc = computed(() => {
            if (isLeftButtonDisabled.value) return new URL('@/assets/figure/btn/send_dis.png', import.meta.url).href;
            if (leftClicked.value) return new URL('@/assets/figure/btn/send_pre.png', import.meta.url).href;
            if (leftHover.value) return new URL('@/assets/figure/btn/send_hov.png', import.meta.url).href;
            return new URL('@/assets/figure/btn/send_nml.png', import.meta.url).href;
        });

        // 右侧按钮的图片逻辑
        const getRightIconSrc = computed(() => {
            if(props.rightButtonType === 'pdf')
            {
                if (rightClicked.value) return new URL('@/assets/figure/btn/pdf_pre.png', import.meta.url).href;
                if (rightHover.value) return new URL('@/assets/figure/btn/pdf_hov.png', import.meta.url).href;
                return new URL('@/assets/figure/btn/pdf_nml.png', import.meta.url).href;
            }
            else
            {
                if (rightClicked.value) return new URL('@/assets/figure/btn/pic_pre.png', import.meta.url).href;
                if (rightHover.value) return new URL('@/assets/figure/btn/pic_hov.png', import.meta.url).href;
                return new URL('@/assets/figure/btn/pic_nml.png', import.meta.url).href;
            }
        });

        const handleLeftClick = () => {
            if (!isLeftButtonDisabled.value) {
                emit('handleLeftClick', inputValue.value); // 发送输入框中的内容到父组件
                inputValue.value = ''; // 发送后清空输入框
                // 1秒后恢复到默认状态
                setTimeout(() => {
                    leftClicked.value = false;
                }, 100);
            }
        };

        const handleRightClick = () => {
            console.log('右侧按钮点击');
            // 1秒后恢复到默认状态
            setTimeout(() => {
                rightClicked.value = false;
            }, 100);
        };

        return {
            inputValue,
            getLeftIconSrc,
            getRightIconSrc,
            handleLeftClick,
            handleRightClick,
            leftHover,
            leftClicked,
            rightHover,
            rightClicked,
        };
        },
    });
</script>

<style scoped>
    .input-box {
        display: flex;
        align-items: center;
        widows: 100%;
        height: 60px;
    }
    
    .left-container {
        flex: 1;
        display: flex;
        flex-direction: row;
        background-color: rgba(0, 0, 0, 0.16);
        border-radius: 50px;
        padding: 12px 12px 12px 20px;
    }

    .left-container input {
        background-color: rgba(0, 0, 0, 0);
        border: none;
        color: rgba(255, 255, 255, 0.7);
        font-size: 16px;
    }

    .left-container input:focus {
        outline: none;
    }

    .right-container {
        padding: 12px;
    }

    .input-field {
        flex: 1;
        padding: 8px;
    }

    .icon-button {
        width: 40px;
        height: 40px;
        background: none;
        border: none;
        cursor: pointer;
        padding: 0;
    }

    .icon-button img {
        width: 100%; 
        height: 100%;
    }
</style>  