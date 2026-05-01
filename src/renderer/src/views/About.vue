<template>

    <div>
        hello about <n-button @click="info">naive-ui</n-button>
        <n-button @click="invokechild">获取子进程数据</n-button>
    </div>
</template>
<script lang="ts" setup>
import { useMessage } from 'naive-ui'
const message = useMessage()
function info() {
    message.info('I don\'t know why nobody told you how to unfold your love', {
        keepAliveOnHover: true
    })
}
async function invokechild() {
    let re = await window.electron.ipcRenderer.invoke('invokechild', '');
    message.info(re, {
        keepAliveOnHover: true
    })
};
</script>