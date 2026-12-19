<template>
  <header class="nav-wrap">
    <nav
      v-liquid="{ radius: 26, bezel: 18, depth: 30, dispersion: 4, blur: 3 }"
      class="nav liquid"
      aria-label="Seções"
    >
      <a
        class="marca"
        href="#inicio"
        aria-label="Ryan Victor, voltar ao início"
      >RV</a>
      <a
        v-for="item in itens"
        :key="item.id"
        class="link"
        :class="{ ativo: ativo === item.id }"
        :href="`#${item.id}`"
        :aria-current="ativo === item.id ? 'true' : undefined"
      >{{ item.texto }}</a>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const itens = [
  { id: 'projetos', texto: 'Projetos' },
  { id: 'experiencia', texto: 'Experiência' },
  { id: 'stack', texto: 'Stack' },
  { id: 'contato', texto: 'Contato' },
]

const ativo = ref('')
let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    entries => {
      for (const e of entries) {
        if (e.isIntersecting) ativo.value = e.target.id === 'inicio' ? '' : e.target.id
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  for (const id of ['inicio', ...itens.map(i => i.id)]) {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  }
})

onUnmounted(() => observer?.disconnect())
</script>

<style scoped>
.nav-wrap {
  position: fixed;
  inset: 14px 12px auto;
  z-index: 50;
  display: flex;
  justify-content: center;
  pointer-events: none;
}

.nav {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 6px;
  border-radius: 26px;
}

.marca {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-right: 6px;
  border-radius: 50%;
  background: var(--texto);
  color: var(--noite);
  font: 800 15px/1 var(--display);
  letter-spacing: -0.03em;
  text-decoration: none;
  transition: transform 0.15s ease;
}

.marca:active {
  transform: scale(0.94);
}

.link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 16px;
  border-radius: 20px;
  border: 1px solid transparent;
  color: var(--nevoa);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease, background-color 0.25s ease, border-color 0.25s ease;
}

.link:hover {
  color: var(--texto);
}

/* A "gota" do item ativo */
.link.ativo {
  color: var(--texto);
  background: color-mix(in srgb, var(--lilas) 16%, transparent);
  border-color: color-mix(in srgb, var(--lilas) 30%, transparent);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.12);
}

@media (max-width: 560px) {
  .marca {
    display: none;
  }

  .link {
    padding: 0 11px;
    font-size: 14px;
  }
}
</style>
