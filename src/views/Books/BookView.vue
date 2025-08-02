<template>
  <default-layout>
    <div v-if="isFormShow">
        <form-add-book @close-form="isFormShow = !isFormShow"></form-add-book>
    </div>
    <div v-else>
      <div class="absolute right-12 top-24">
        <button
          @click="isFormShow = !isFormShow"
          class="h-10 px-4 text-white rounded-md cursor-pointer flex items-center justify-center bg-blue-400"
        >
          <span class="material-symbols-outlined"> add </span>
          New book
        </button>
      </div>
      <div class="flex items-center justify-between">
        <div class="w-1/2">
          <heading>Book list page</heading>
          <small-text
            >Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            Consequatur facilis quasi, laboriosam quisquam inventore illum
            magnam consectetur ullam ratione voluptatum!</small-text
          >
        </div>
      </div>
      <div>
        <h1 class="text-md font-bold mt-8">Quick filter</h1>
        <div class="flex items-end gap-2">
          <div>
            <label for="author">Author's name:</label> <br />
            <input
              type="text"
              name="author"
              id="author"
              placeholder="Search by author's name"
              class="h-10 mt-2 border border-gray-400 px-4 rounded-md"
            />
          </div>
          <div>
            <label for="publish">Publish year:</label> <br />
            <input
              type="number"
              name="author"
              id="author"
              class="h-10 mt-2 border border-gray-400 px-4 rounded-md"
              placeholder="Publish year"
            />
          </div>
          <div>
            <label for="available">Available Status:</label><br />
            <select
              name="available"
              id="available"
              class="h-10 mt-2 border border-gray-400 px-4 rounded-md"
            >
              <option selected disabled>Choose type to show</option>
              <option value="all">All type of Avialable</option>
              <option value="all">Only books that avialable</option>
              <option value="all">Only books that not avialable</option>
            </select>
          </div>
          <button
            class="h-10 px-4 text-white rounded-md cursor-pointer gap-1 flex items-center justify-center bg-blue-400"
          >
            <span class="material-symbols-outlined"> search </span>
            Search
          </button>
        </div>
      </div>
      <div class="flex gap-1 items-center mt-8">
        <router-link class="px-4 py-1 bg-blue-400 rounded-md text-white text-sm"
          >All</router-link
        >
        <router-link class="px-4 py-1 bg-gray-100 rounded-md text-sm"
          >Economic</router-link
        >
        <router-link class="px-4 py-1 bg-gray-100 rounded-md text-sm"
          >Comedy</router-link
        >
        <router-link class="px-4 py-1 bg-gray-100 rounded-md text-sm"
          >Information Technology</router-link
        >
        <router-link class="px-4 py-1 bg-gray-100 rounded-md text-sm"
          >Programming</router-link
        >
        <router-link class="px-4 py-1 bg-gray-100 rounded-md text-sm"
          >Rules</router-link
        >
        <router-link class="px-4 py-1 bg-gray-100 rounded-md text-sm"
          >Game</router-link
        >
      </div>
      <book-list :books="books"></book-list>
    </div>
  </default-layout>
</template>

<script setup>
import BookList from "@/components/widgets/Books/BookList.vue";
import DefaultLayout from "@/layouts/DefaultLayout.vue";
import FormAddBook from "@/components/widgets/Books/FormAddBook.vue";

import { useBookStore } from "@/stores/books";
import { ref } from "vue";

const isFormShow = ref(false);
const store = useBookStore();
const books = ref(store.books)

</script>
