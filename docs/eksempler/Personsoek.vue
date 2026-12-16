<script setup>
import { computed, ref } from "vue";

const navn = ["Ane", "Mina", "Jonas"];
const sok = ref("");

const treff = computed(() => {
  const tekst = sok.value.trim().toLowerCase();
  return navn.filter(person => person.toLowerCase().includes(tekst));
});
</script>

<template>
  <label for="navn">Søk etter navn</label>
  <input id="navn" v-model="sok" type="search">
  <p role="status">Antall treff: {{ treff.length }}</p>
  <ul>
    <li v-for="person in treff" :key="person">{{ person }}</li>
  </ul>
</template>
