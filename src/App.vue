<script setup>
import { useUserStore } from "@/store/modules/user";
const userStore = useUserStore();
const token = userStore.token;
const nickName = userStore.userInfo.nickname;
userStore.setToken("123456");
</script>

<template>
   <div>
      {{ token }}
    </div>
    <div>{{ nickName }}</div>
  <svg-icon icon-class="tree" style="height: 25px;width: 16px;"/>
</template>
