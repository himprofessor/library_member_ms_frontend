<template>
  <div>
    <heading>Form add a new book</heading>
    <p>Pleas fill all required informations in fields below:</p>
    <form action="#" class="mt-4">
      <div class="grid grid-cols-3 gap-4">
        <div class="flex flex-col gap-2">
          <label for="title"
            >Book's title: <span class="text-red-500">*</span></label
          >
          <input
            type="text"
            name="title"
            id="title"
            required
            placeholder="Book's title"
            class="h-10 border border-gray-400 px-4 rounded-md"
          />
        </div>
        <div class="flex flex-col gap-2">
          <label for="title"
            >Book's author: <span class="text-red-500">*</span></label
          >
          <input
            type="text"
            name="author"
            id="author"
            required
            placeholder="Author's name"
            class="h-10 border border-gray-400 px-4 rounded-md"
          />
        </div>
        <div class="flex flex-col gap-2">
          <label for="title"
            >Book's ISBN: <span class="text-red-500">*</span></label
          >
          <input
            type="text"
            name="isbn"
            id="isbn"
            required
            placeholder=".e.g: 2132-320334-2332"
            class="h-10 border border-gray-400 px-4 rounded-md"
          />
        </div>
        <div class="flex flex-col gap-2">
          <label for="publish-year"
            >Publish Year: <span class="text-red-500">*</span></label
          >
          <input
            type="number"
            name="publish-year"
            id="publish-year"
            required
            placeholder=".e.g: 2000"
            class="h-10 border border-gray-400 px-4 rounded-md"
          />
        </div>
        <div class="flex flex-col gap-2">
          <label for="title"
            >Number of Copies: <span class="text-red-500">*</span></label
          >
          <input
            type="text"
            name="isbn"
            id="isbn"
            required
            placeholder=".e.g: 1 - 1xxxxxx"
            class="h-10 border border-gray-400 px-4 rounded-md"
          />
        </div>
      </div>
      <div class="mt-4 w-full">
        <label for="description">Description:</label> <br />
        <textarea
          name="description"
          id="description"
          rows="3"
          class="w-full border border-gray-400 rounded-md p-4 mt-2"
        ></textarea>
      </div>
      <div class="w-full flex mt-4 gap-4 justify-end">
        <button type="button" @click="$emit('close-form')" class="h-10 cursor-pointer flex items-center justify-center px-4 rounded-md bg-gray-200">Back book view</button>
        <button class="h-10 flex items-center justify-center px-4 rounded-md bg-blue-400 text-white cursor-pointer">Save book</button>
      </div>
    </form>
  </div>
</template>

<script setup></script>
