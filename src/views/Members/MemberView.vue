<template>
  <default-layout>
    <div class="w-1/2">
      <heading>Members list page</heading>
      <small-text
        >Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi
        sapiente provident est consectetur tenetur ut. Eaque aut, fuga quae
        inventore eveniet amet culpa. Praesentium, voluptatem.</small-text
      >
    </div>
    <div class="absolute top-20 right-12">
        <button class="h-10 px-4 bg-blue-400 rounded-md text-white">Add a new member</button>
    </div>

    <div class="mt-4">
        <h1 class="text-lg font-bold">Quick filter on members</h1>
        <form action="#" class="mt-2 flex items-end w-full gap-4">
            <div class="flex flex-col gap-2 w-full">
                <label for="member-id">Member's ID:</label>
                <input type="number" name="member-id" id="member-id" placeholder="Enter a member's ID" class="px-4 h-10 flex items-center border border-gray-300 rounded-md">
            </div>
            <div class="flex flex-col gap-2 w-full">
                <label for="date-of-birth">Member's date of birth:</label>
                <input type="date" name="date-of-birth" id="date-of-birth" placeholder="Enter a member's date of birth" class="px-4 h-10 flex items-center border border-gray-300 rounded-md">
            </div>
            <div class="flex flex-col gap-2 w-full">
                <label for="username">Member's name:</label>
                <input type="text" name="username" id="username" placeholder="Enter a member's name" class="px-4 h-10 flex items-center border border-gray-300 rounded-md">
            </div>
            <button class="h-10 px-4 bg-blue-400 rounded-md text-white">Search</button>
        </form>
    </div>

    <member-list class="mt-8"></member-list>
  </default-layout>
</template>

<script setup>
import DefaultLayout from "@/layouts/DefaultLayout.vue";
import MemberList from "@/components/widgets/Members/MemberList.vue";
</script>

<style lang="scss" scoped></style>
