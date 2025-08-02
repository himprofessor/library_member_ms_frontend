<template>
    <div class="w-full mx-auto bg-white shadow-lg rounded-xl overflow-hidden mt-8">
        <!-- Responsive container for the table -->
        <div class="overflow-x-auto">
            <table class="w-full divide-y divide-gray-200">
                <thead class="bg-gray-100">
                    <tr>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-xl">
                            ID
                        </th>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Name & Contact
                        </th>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Address
                        </th>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Gender
                        </th>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Birthday
                        </th>
                        <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-xl">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                    <!-- Sample Member 1 -->
                    <tr class="hover:bg-gray-50">
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            001
                        </td>
                        <td class="px-6 py-4 text-sm text-gray-800">
                            <div class="font-semibold">Alice Johnson</div>
                            <div class="text-gray-600">alice.j@example.com</div>
                            <div class="text-gray-600">+1 (555) 123-4567</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            123 Maple St, Anytown, USA
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            Female
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            1990-05-15
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <a href="#" class="text-indigo-600 hover:text-indigo-900 mr-4">Detail</a>
                            <a href="#" class="text-blue-600 hover:text-blue-900 mr-4">Edit</a>
                            <a href="#" class="text-red-600 hover:text-red-900">Delete</a>
                        </td>
                    </tr>
                    <!-- Sample Member 2 -->
                    <tr class="hover:bg-gray-50">
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            002
                        </td>
                        <td class="px-6 py-4 text-sm text-gray-800">
                            <div class="font-semibold">Bob Williams</div>
                            <div class="text-gray-600">bob.w@example.com</div>
                            <div class="text-gray-600">+1 (555) 987-6543</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            456 Oak Ave, Somewhere, USA
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            Male
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            1988-11-22
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <a href="#" class="text-indigo-600 hover:text-indigo-900 mr-4">Detail</a>
                            <a href="#" class="text-blue-600 hover:text-blue-900 mr-4">Edit</a>
                            <a href="#" class="text-red-600 hover:text-red-900">Delete</a>
                        </td>
                    </tr>
                    <!-- Sample Member 3 -->
                    <tr class="hover:bg-gray-50">
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            003
                        </td>
                        <td class="px-6 py-4 text-sm text-gray-800">
                            <div class="font-semibold">Charlie Davis</div>
                            <div class="text-gray-600">charlie.d@example.com</div>
                            <div class="text-gray-600">+1 (555) 234-5678</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            789 Pine Ln, Nowhere, USA
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            Non-binary
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            1995-03-01
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <a href="#" class="text-indigo-600 hover:text-indigo-900 mr-4">Detail</a>
                            <a href="#" class="text-blue-600 hover:text-blue-900 mr-4">Edit</a>
                            <a href="#" class="text-red-600 hover:text-red-900">Delete</a>
                        </td>
                    </tr>
                    <!-- Sample Member 4 -->
                    <tr class="hover:bg-gray-50">
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            004
                        </td>
                        <td class="px-6 py-4 text-sm text-gray-800">
                            <div class="font-semibold">Diana Prince</div>
                            <div class="text-gray-600">diana.p@example.com</div>
                            <div class="text-gray-600">+1 (555) 876-5432</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            321 Elm Rd, Metropolis, USA
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            Female
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            1985-07-07
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <a href="#" class="text-indigo-600 hover:text-indigo-900 mr-4">Detail</a>
                            <a href="#" class="text-blue-600 hover:text-blue-900 mr-4">Edit</a>
                            <a href="#" class="text-red-600 hover:text-red-900">Delete</a>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup></script>
