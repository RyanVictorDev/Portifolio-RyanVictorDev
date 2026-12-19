<template>
  <a
    class="pular sr-only"
    href="#projetos"
  >Pular para os projetos</a>
  <Navegacao />
  <main>
    <Abertura />
    <Projetos />
    <Experiencia />
  </main>
  <Contato />
</template>

<script setup lang="ts">
import Abertura from './components/Abertura.vue'
import Contato from './components/Contato.vue'
import Experiencia from './components/Experiencia.vue'
import Navegacao from './components/Navegacao.vue'
import Projetos from './components/Projetos.vue'
</script>

<style>
.pular:focus {
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 100;
  width: auto;
  height: auto;
  clip: auto;
  padding: 10px 16px;
  border-radius: 12px;
  background: var(--texto);
  color: var(--noite);
}
</style>
