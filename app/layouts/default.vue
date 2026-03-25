<template>

    <header>
        <nav>
            <NuxtLink to="/">Главная</NuxtLink>
            <NuxtLink to="/about">О нас</NuxtLink>
        </nav>
    </header>

    <main>
        <slot></slot>
    </main>

    <footer>
        <p>© 2026 DrGreeb</p>
    </footer>


</template>

<script setup lang='ts'></script>

<style scoped>
    * {
            background-color: azure;
            height: 100%;
    }

    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
    }

    nav {
        display: flex;
        gap: 1rem;
    }

    main {
        padding: 1rem;
        height: 85vh;
    }

    footer {
        padding: 1rem;
        text-align: center;
    }
</style>