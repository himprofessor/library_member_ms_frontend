<template>
  <default-layout>
    <heading>Dashboard view</heading>
    <small-text
      >Quick access on the system with this page for generall
      popose.</small-text
    >

    <div class="grid grid-cols-4 gap-4 my-4">
      <div
        class="border border-gray-200 rounded-md p-4 flex flex-col items-center"
      >
        <div
          class="h-12 w-12 rounded-4xl bg-blue-200 flex items-center justify-center text-blue-500"
        >
          <span class="material-symbols-outlined"> article_person </span>
        </div>
        <Heading>303</Heading>
        <small-text>Total members in system</small-text>
      </div>
      <div
        class="border border-gray-200 rounded-md p-4 flex flex-col items-center"
      >
        <div
          class="h-12 w-12 rounded-4xl bg-teal-200 flex items-center justify-center text-teal-500"
        >
          <span class="material-symbols-outlined"> book_5 </span>
        </div>
        <Heading>303</Heading>
        <small-text>Total books in system</small-text>
      </div>
      <div
        class="border border-gray-200 rounded-md p-4 flex flex-col items-center"
      >
        <div
          class="h-12 w-12 rounded-4xl bg-purple-200 flex items-center justify-center text-purple-500"
        >
          <span class="material-symbols-outlined"> list_alt </span>
        </div>
        <Heading>303</Heading>
        <small-text>Total books has been borrowed</small-text>
      </div>
      <div
        class="border border-gray-200 rounded-md p-4 flex flex-col items-center"
      >
        <div
          class="h-12 w-12 rounded-4xl bg-red-200 flex items-center justify-center text-red-500"
        >
          <span class="material-symbols-outlined"> alarm </span>
        </div>
        <Heading>303</Heading>
        <small-text>Books late to return in system</small-text>
      </div>
    </div>

    <div class="mt-8 w-full">
      <heading>Borrowing a book</heading>
      <small-text
        >Quick borrowing a book from the system by filtering book's ISBN and
        memeber's ID</small-text
      >
      <form action="#" class="w-full flex gap-4 items-end mt-4">
        <div class="flex flex-col gap-2 w-full">
          <label for="isbn">Book's ISBN</label>
          <input
            type="text"
            name="isbn"
            id="isbn"
            placeholder="Ex. 2033-203-30"
            class="p-2 border border-gray-300 rounded-md px-4"
          />
        </div>
        <div class="flex flex-col gap-2 w-full">
          <label for="isbn">Member's ID</label>
          <input
            type="text"
            name="isbn"
            id="isbn"
            placeholder="Ex. 2033-203-30"
            class="p-2 border border-gray-300 rounded-md px-4"
          />
        </div>
        <button class="h-10 px-4 w-70 bg-blue-500 rounded-md text-white">Borrow now</button>
      </form>
    </div>

    <div class="mt-8">
        <heading>Borrowing History</heading>
        <small-text>List of the members who has been borrowed our books.</small-text>

        <div class="flex gap-1 items-center mt-4">
            <button class="p-1 px-4 bg-blue-400 border border-blue-400 text-white text-xs">All</button>
            <button class="p-1 px-4 border border-gray-400 text-gray-500 text-xs">On loan</button>
            <button class="p-1 px-4 border border-gray-400 text-gray-500 text-xs">Overdue</button>
        </div>
         <table class="min-w-full divide-y divide-gray-200 mt-4">
      <thead class="bg-gray-50">
        <tr>
          <th
            scope="col"
            class="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-md"
          >
            Book ID
          </th>
          <th
            scope="col"
            class="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
          >
            Member ID
          </th>
          <th
            scope="col"
            class="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
          >
            Borrow Date
          </th>
          <th
            scope="col"
            class="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
          >
            Return date
          </th>
          <th
            scope="col"
            class="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
          >
            Availability
          </th>
          <th
            scope="col"
            class="px-3 py-2 sm:px-6 sm:py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-md"
          >
            Actions
          </th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        <!-- Sample Book 1 -->
        <tr>
          <td
            class="px-3 py-2 sm:px-6 sm:py-4 whitespace-nowrap text-sm font-medium text-gray-900"
          >
            BK001
          </td>
          <td
            class="px-3 py-2 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-500"
          >
            0001
          </td>
          <td
            class="px-3 py-2 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-500"
          >
            12-June-2024
          </td>
          <td
            class="px-3 py-2 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-500"
          >
            20-June-2024
          </td>
          <td class="px-3 py-2 sm:px-6 sm:py-4 whitespace-nowrap text-sm">
            <span
              class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800"
            >
              07 day on loan
            </span>
          </td>
          <td
            class="px-3 py-2 sm:px-6 sm:py-4 whitespace-nowrap text-right text-sm font-medium"
          >
            <a
              href="#"
              class="text-blue-600 hover:text-blue-900 mr-2 rounded-md"
              >Edit</a
            >
            <a href="#" class="text-red-600 hover:text-red-900 rounded-md"
              >Delete</a
            >
          </td>
        </tr>
      </tbody>
    </table>
    </div>
  </default-layout>
</template>

<script setup>
import DefaultLayout from "@/layouts/DefaultLayout.vue";
</script>

<style lang="scss" scoped></style>
