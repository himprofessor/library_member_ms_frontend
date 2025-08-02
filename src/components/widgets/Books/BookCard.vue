<template>
  <base-card class="relative">
    <h1 class="text-lg text-gray-600 font-bold">
      {{props.book.title}}
    </h1>
    <small-text>by: {{ props.book.author }}</small-text>
    <small-text>Publish at: {{props.book.publish_date}}</small-text>
    <small-text>Number of copies: {{props.book.number_of_copies}} peices</small-text>
    <div>
      <span v-for="type in props.book.genres" :key="type"
        class="text-xs border px-2 rounded-xl bg-blue-100 border-blue-200 me-2"
        >{{type}}</span
      >
    </div>
    <p class="my-4 text-xs">
     {{props.book.description}}
    </p>
    <div class="flex items-center justify-between gap-2">
        <p class="text-green-500">Avialable: 20</p>
      <div class="flex items-center gap-2">
        <div
          class="h-10 cursor-pointer w-10 rounded-4xl flex items-center justify-center bg-blue-100 text-blue-600"
        >
          <span class="material-symbols-outlined"> visibility </span>
        </div>
        <div
          class="h-10 cursor-pointer w-10 rounded-4xl flex items-center justify-center bg-yellow-100 text-yellow-600"
        >
          <span class="material-symbols-outlined"> edit_square </span>
        </div>
        <div
          class="h-10 cursor-pointer w-10 rounded-4xl flex items-center justify-center bg-red-100 text-red-600"
        >
          <span class="material-symbols-outlined"> delete </span>
        </div>
      </div>
    </div>
  </base-card>
</template>

<script setup>
import { defineProps } from 'vue';
const props = defineProps(["book"]);
</script>

<style lang="scss" scoped></style>
