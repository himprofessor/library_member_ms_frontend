<template>
  <div class="bg-blue-400 flex flex-col justify-between">
    <div>
      <router-link to="/"
        class="py-4 px-12 hover:bg-blue-300 text-white flex items-center gap-2 border-b border-b-blue-300"
      >
        <span class="material-symbols-outlined"> dashboard </span>
        <span>Dashboard</span>
      </router-link>
      <router-link to="/book"
        class="py-4 px-12 hover:bg-blue-300 text-white flex items-center gap-2 border-b border-b-blue-300"
      >
        <span class="material-symbols-outlined"> book_5 </span>
        <span>Books list</span>
      </router-link>
      <router-link to="/member"
        class="py-4 px-12 hover:bg-blue-300 text-white flex items-center gap-2 border-b border-b-blue-300"
      >
        <span class="material-symbols-outlined"> article_person </span>
        <span>Memebers list</span>
      </router-link>
      <router-link
        class="py-4 px-12 hover:bg-blue-300 text-white flex items-center gap-2 border-b border-b-blue-300"
      >
        <span class="material-symbols-outlined"> list_alt </span>
        <span>Borrowing records</span>
      </router-link>
      <router-link
        class="py-4 px-12 hover:bg-blue-300 text-white flex items-center gap-2 border-b border-b-blue-300"
      >
        <span class="material-symbols-outlined"> history </span>
        <span>History</span>
      </router-link>
    </div>
  </div>
</template>

<script setup></script>
