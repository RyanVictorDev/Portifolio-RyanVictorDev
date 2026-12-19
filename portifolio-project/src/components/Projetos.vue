<template>
  <section
    id="projetos"
    class="secao"
  >
    <div class="container">
      <h2 class="secao-titulo">
        Projetos
      </h2>
      <p class="secao-intro">
        Produtos que planejei, desenhei e coloquei de pé, do banco de dados à última animação.
      </p>

      <article
        v-for="(p, i) in destaques"
        :key="p.id"
        class="destaque"
        :class="{ invertido: i % 2 === 1 }"
        :style="{ '--cor': p.cor }"
      >
        <component
          :is="p.codigo ? 'a' : 'div'"
          class="moldura"
          :href="p.codigo"
          :target="p.codigo ? '_blank' : undefined"
          :rel="p.codigo ? 'noopener' : undefined"
          :aria-label="p.codigo ? `Código do ${p.nome} no GitHub` : undefined"
        >
          <img
            :src="p.imagem"
            :alt="p.alt"
            width="1440"
            height="900"
            loading="lazy"
            decoding="async"
          >
        </component>

        <div class="info">
          <h3>{{ p.nome }}</h3>
          <p class="resumo">
            {{ p.resumo }}
          </p>
          <ul class="feitos">
            <li
              v-for="f in p.feitos"
              :key="f"
            >
              {{ f }}
            </li>
          </ul>
          <p class="stack">
            <span class="sr-only">Tecnologias: </span>{{ p.stack.join(', ') }}
          </p>
          <a
            v-if="p.codigo"
            class="botao botao-vazado codigo"
            :href="p.codigo"
            target="_blank"
            rel="noopener"
          >
            <Icone
              nome="github"
              :tamanho="18"
            />
            Ver código
          </a>
        </div>
      </article>

      <h3 class="outros-titulo">
        Mais coisas que construí
      </h3>
      <ul class="outros">
        <li
          v-for="p in outros"
          :key="p.nome"
        >
          <component
            :is="p.codigo ? 'a' : 'div'"
            class="o-linha"
            :href="p.codigo"
            :target="p.codigo ? '_blank' : undefined"
            :rel="p.codigo ? 'noopener' : undefined"
          >
            <span class="o-nome">{{ p.nome }}</span>
            <span class="o-resumo">{{ p.resumo }}</span>
            <span class="o-stack">{{ p.stack.join(', ') }}</span>
            <Icone
              v-if="p.codigo"
              class="o-icone"
              nome="github"
              :tamanho="18"
            />
          </component>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import Icone from './Icone.vue'
import { destaques, outros } from '@/data'
</script>

<style scoped>
.destaque {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(28px, 5vw, 72px);
  align-items: center;
  margin-top: clamp(72px, 10vw, 128px);
}

.destaque.invertido {
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
}

.destaque.invertido .moldura {
  order: 2;
}

.moldura {
  position: relative;
  display: block;
  border-radius: 22px;
  isolation: isolate;
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

/* Um halo na cor do próprio projeto */
.moldura::before {
  content: '';
  position: absolute;
  inset: 8% 6% -6%;
  z-index: -1;
  border-radius: 40px;
  background: var(--cor);
  filter: blur(60px);
  opacity: 0.22;
  transition: opacity 0.35s ease;
}

.moldura img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 22px;
  border: 1px solid rgb(255 255 255 / 0.12);
  box-shadow: 0 30px 60px -30px var(--sombra);
}

a.moldura:hover {
  transform: translateY(-4px);
}

a.moldura:hover::before {
  opacity: 0.36;
}

.info h3 {
  font-size: clamp(40px, 5vw, 60px);
  font-variation-settings: 'opsz' 96;
}

.resumo {
  margin-top: 16px;
  font-size: 19px;
  color: #ddd6ee;
}

.feitos {
  margin: 22px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 12px;
  color: var(--nevoa);
  font-size: 16px;
}

.feitos li {
  position: relative;
  padding-left: 22px;
}

.feitos li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.62em;
  width: 10px;
  height: 2px;
  border-radius: 2px;
  background: var(--cor);
}

.stack {
  margin-top: 22px;
  font-size: 15px;
  color: var(--texto);
  opacity: 0.8;
}

.codigo {
  margin-top: 26px;
}

.outros-titulo {
  margin-top: clamp(96px, 12vw, 152px);
  font-size: clamp(28px, 3.2vw, 36px);
}

.outros {
  list-style: none;
  margin: 24px 0 0;
  padding: 0;
  border-top: 1px solid var(--linha);
}

.outros li {
  border-bottom: 1px solid var(--linha);
}

.o-linha {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) 220px 24px;
  gap: 24px;
  align-items: baseline;
  padding: 24px 4px;
  text-decoration: none;
  transition: background-color 0.2s ease, padding 0.25s ease;
}

a.o-linha:hover {
  background: rgb(255 255 255 / 0.025);
  padding-left: 14px;
}

.o-nome {
  font: 700 22px/1.2 var(--display);
}

.o-resumo {
  color: var(--nevoa);
  font-size: 16px;
}

.o-stack {
  font-size: 14px;
  color: var(--texto);
  opacity: 0.75;
}

.o-icone {
  align-self: center;
  color: var(--nevoa);
}

a.o-linha:hover .o-icone {
  color: var(--texto);
}

@media (max-width: 900px) {
  .destaque,
  .destaque.invertido {
    grid-template-columns: 1fr;
  }

  .destaque.invertido .moldura {
    order: 0;
  }

  .o-linha {
    grid-template-columns: minmax(0, 1fr) 24px;
    gap: 6px 16px;
  }

  .o-nome { grid-column: 1; grid-row: 1; }
  .o-icone { grid-column: 2; grid-row: 1; }
  .o-resumo { grid-column: 1 / -1; }
  .o-stack { grid-column: 1 / -1; }
}
</style>
