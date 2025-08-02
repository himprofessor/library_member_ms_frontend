<template>
    <div class="grid grid-cols-4 gap-4">
        <book-card v-for="book in props.books" :key="book" :book="book"></book-card>
    </div>
</template>

<script setup>
import BookCard from './BookCard.vue';
import { defineProps } from 'vue';
const props = defineProps(["books"]);
</script>
