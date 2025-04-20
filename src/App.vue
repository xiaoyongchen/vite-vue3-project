<script setup>
import { useUserStore } from "@/store/modules/user";
import userApi from "./utils/http/demo";
const userStore = useUserStore();
const token = userStore.token;
const nickName = userStore.userInfo.nickname;
userStore.setToken("123456");
userApi.testApi();
</script>

<template>
   <div>
      {{ token }}
    </div>
    <div>{{ nickName }}</div>
  <svg-icon icon-class="tree" style="height: 25px;width: 16px;"/>
  <svg-icon class-name="m-8" icon-class="tree" style="height: 25px;width: 16px;"/>

</template>
