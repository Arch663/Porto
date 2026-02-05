<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

type user = {
  id: number,
  name: string,
  email: string,
  count: number
}

const user = reactive <user> ({
  id: 1,
  name: "arch",
  email: "arch@gmmail.com",
  count: 0
})

const isActive = ref<boolean>(false)
const isActiveValue = computed<string>(()=>{
  return isActive.value ? 'active' : 'not active'
})

</script>

<template>
  <input type="text" name="name" v-model="user.name">
  <p>{{ user.id }}</p>
  <p>{{ user.name }}</p>
  <p>{{ user.email }}</p>
  <button @click="user.count++">{{ user.count }}</button> <br>
  <div></div>
  <button @click="isActive = !isActive" :class="isActive ? 'text-green-500' : 'text-red-500' ">
      {{ isActiveValue }}
  </button>
  <div :class="{'text-blue-500': isActive }">{{isActiveValue }}</div>


</template>