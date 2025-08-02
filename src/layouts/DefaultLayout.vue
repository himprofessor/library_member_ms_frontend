<template>
    <header class="h-16 flex items-center shadow-md px-12">
        <Navigation></Navigation>
    </header>
    <main class="flex">
        <aside-bar class="absolute h-screen top-16 left-0"></aside-bar>
        <div class="section p-4 w-screen ps-74 pe-12">
            <slot></slot>
        </div>
    </main>
</template>

<script setup>
import Navigation from '@/components/widgets/Navigation.vue';
import AsideBar from '@/components/widgets/AsideBar.vue';
</script>
