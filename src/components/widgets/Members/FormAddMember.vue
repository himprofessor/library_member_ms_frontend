<template>
  <div>
    <form>
      <!-- Member ID -->
      <div class="mb-4">
        <label
          for="memberId"
          class="block text-gray-700 text-sm font-semibold mb-2"
          >Member ID</label
        >
        <input
          type="text"
          id="memberId"
          name="memberId"
          placeholder="e.g., 005"
          class="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ease-in-out"
          required
        />
      </div>

      <!-- Full Name -->
      <div class="mb-4">
        <label
          for="fullName"
          class="block text-gray-700 text-sm font-semibold mb-2"
          >Full Name</label
        >
        <input
          type="text"
          id="fullName"
          name="fullName"
          placeholder="e.g., John Doe"
          class="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ease-in-out"
          required
        />
      </div>

      <!-- Email Address -->
      <div class="mb-4">
        <label
          for="email"
          class="block text-gray-700 text-sm font-semibold mb-2"
          >Email Address</label
        >
        <input
          type="email"
          id="email"
          name="email"
          placeholder="e.g., john.doe@example.com"
          class="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ease-in-out"
          required
        />
      </div>

      <!-- Phone Number -->
      <div class="mb-4">
        <label
          for="phone"
          class="block text-gray-700 text-sm font-semibold mb-2"
          >Phone Number</label
        >
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder="e.g., +1 (123) 456-7890"
          class="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ease-in-out"
        />
      </div>

      <!-- Address -->
      <div class="mb-4">
        <label
          for="address"
          class="block text-gray-700 text-sm font-semibold mb-2"
          >Address</label
        >
        <textarea
          id="address"
          name="address"
          rows="3"
          placeholder="e.g., 123 Main St, City, Country"
          class="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ease-in-out"
        ></textarea>
      </div>

      <!-- Gender -->
      <div class="mb-4">
        <label
          for="gender"
          class="block text-gray-700 text-sm font-semibold mb-2"
          >Gender</label
        >
        <select
          id="gender"
          name="gender"
          class="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ease-in-out"
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Non-binary">Non-binary</option>
          <option value="Prefer not to say">Prefer not to say</option>
        </select>
      </div>

      <!-- Birthday -->
      <div class="mb-6">
        <label
          for="birthday"
          class="block text-gray-700 text-sm font-semibold mb-2"
          >Birthday</label
        >
        <input
          type="date"
          id="birthday"
          name="birthday"
          class="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 ease-in-out"
        />
      </div>

      <!-- Submit Button -->
      <div class="flex items-center justify-center">
        <button
          type="submit"
          class="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-200 ease-in-out transform hover:scale-105"
        >
          Add Member
        </button>
      </div>
    </form>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped></style>
