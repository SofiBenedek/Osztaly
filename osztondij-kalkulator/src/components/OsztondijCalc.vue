<template>
    <h1 class="text-center">Ösztöndíj kalkulátor</h1>
    <div class="container">
        <form class="container">
            <p>Évismétlő / esti / 2. szakma: <input type="radio" name="jar" v-model="nemJar" :value="true"></p>
            <p>Nappali: <input type="radio" name="jar" v-model="nemJar" value="false"></p>
            <p>
                <input type="text" v-model="atlag">
            </p>
            <button class="btn btn-primary">Számol</button>
        </form>
        <p v-if="nemJar" class="text-danger">Nem jár ösztöndíj!</p>
        <p v-else>Ösztöndíj összege{{ store.osztondij }} Ft</p>
    </div>
</template>

<script setup>

    import { useOsztondijStore } from '@/stores/osztondij';

    import { ref } from 'vue';
    const store = useOsztondijStore()
    const nemJar = ref()
    const atlag = ref()
</script>