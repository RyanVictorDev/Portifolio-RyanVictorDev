<template>
  <section
    id="inicio"
    class="abertura"
  >
    <div
      class="parede"
      aria-hidden="true"
    >
      <div
        v-for="(coluna, c) in colunas"
        :key="c"
        class="coluna"
        :class="`coluna-${c}`"
      >
        <div class="trilho">
          <img
            v-for="(src, i) in [...coluna, ...coluna]"
            :key="i"
            :src="src"
            alt=""
            loading="eager"
            decoding="async"
          >
        </div>
      </div>
    </div>

    <div class="container conteudo">
      <div class="texto">
        <h1 class="nome">
          <span>Ryan</span>
          <span>Victor</span>
        </h1>
        <p class="frase">
          Desenvolvedor full stack. Faço o produto inteiro: a API em Rails ou Spring,
          a interface em Vue ou React e o cuidado com o detalhe que o usuário sente sem perceber.
        </p>
        <div class="acoes">
          <a
            class="botao botao-cheio"
            href="#projetos"
          >Ver projetos</a>
          <a
            class="botao botao-vazado"
            :href="contato.curriculo"
            download="Ryan-Victor-Curriculo.pdf"
          >
            <Icone
              nome="baixar"
              :tamanho="18"
            />
            Baixar currículo
          </a>
        </div>
      </div>

      <aside
        v-liquid="{ radius: 28, bezel: 22, depth: 34, dispersion: 5, blur: 1.2 }"
        class="cartao liquid"
        aria-label="Contato rápido"
      >
        <img
          class="foto"
          src="/ryan.webp"
          alt="Foto de Ryan Victor"
          width="72"
          height="72"
        >
        <div class="cartao-texto">
          <p class="cartao-nome">
            Ryan Victor
          </p>
          <p class="status">
            <span class="ponto" />Aberto a freelas e novas vagas
          </p>
        </div>
        <div class="redes">
          <a
            :href="contato.github"
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
          >
            <Icone nome="github" />
          </a>
          <a
            :href="contato.linkedin"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
          >
            <Icone
              nome="linkedin"
              :tamanho="18"
            />
          </a>
          <a
            :href="`mailto:${contato.email}`"
            aria-label="E-mail"
          >
            <Icone nome="email" />
          </a>
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
import Icone from './Icone.vue'
import { contato } from '@/data'

const colunas = [
  ['/projetos/marcaink_home.webp', '/projetos/mare_dive.webp', '/projetos/salao_console.webp'],
  ['/projetos/mare_menu.webp', '/projetos/salao_console.webp', '/projetos/marcaink_home.webp'],
  ['/projetos/salao_console.webp', '/projetos/marcaink_home.webp', '/projetos/mare_menu.webp'],
]
</script>

<style scoped>
.abertura {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
  isolation: isolate;
}

/* Parede de telas reais dos projetos, atrás do vidro */
.parede {
  position: absolute;
  z-index: -1;
  top: -20%;
  bottom: -20%;
  right: -6%;
  width: 64%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  transform: rotate(-9deg);
  mask-image: linear-gradient(90deg, transparent 0%, #000 34%, #000 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 34%, #000 100%);
  opacity: 0.85;
}

.parede::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, var(--noite) 0%, transparent 22%, transparent 78%, var(--noite) 100%),
    color-mix(in srgb, var(--noite) 30%, transparent);
}

.coluna {
  overflow: hidden;
}

.trilho {
  display: flex;
  flex-direction: column;
  gap: 18px;
  animation: subir 70s linear infinite;
}

.coluna-1 .trilho {
  animation-name: descer;
  animation-duration: 84s;
}

.coluna-2 .trilho {
  animation-duration: 60s;
}

.trilho img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 14px;
  border: 1px solid rgb(255 255 255 / 0.08);
}

@keyframes subir {
  from { transform: translateY(0); }
  to { transform: translateY(calc(-50% - 9px)); }
}

@keyframes descer {
  from { transform: translateY(calc(-50% - 9px)); }
  to { transform: translateY(0); }
}

.conteudo {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 40px;
  padding-top: 120px;
  padding-bottom: 72px;
}

.nome {
  display: flex;
  flex-direction: column;
  font-size: clamp(84px, 14vw, 208px);
  font-weight: 800;
  line-height: 0.86;
  letter-spacing: -0.035em;
  font-variation-settings: 'opsz' 96;
}

.nome span:last-child {
  padding-left: 0.42em;
  color: transparent;
  -webkit-text-stroke: 1.5px var(--texto);
}

.frase {
  margin-top: 36px;
  max-width: 46ch;
  font-size: clamp(18px, 1.6vw, 21px);
  color: #d6d0e6;
}

.acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.cartao {
  width: 344px;
  padding: 22px;
  border-radius: 28px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 16px 14px;
  align-items: center;
  margin-bottom: 8px;
}

.foto {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid rgb(255 255 255 / 0.25);
}

.cartao-nome {
  font: 700 19px/1.2 var(--display);
}

.status {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  font-size: 14px;
  line-height: 1.35;
  color: #ddd6ee;
}

.ponto {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ambar);
  box-shadow: 0 0 0 0 rgb(246 195 106 / 0.6);
  animation: pulso 2.4s ease-out 3;
}

@keyframes pulso {
  70% { box-shadow: 0 0 0 9px rgb(246 195 106 / 0); }
  100% { box-shadow: 0 0 0 0 rgb(246 195 106 / 0); }
}

.redes {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.redes a {
  display: grid;
  place-items: center;
  height: 46px;
  border-radius: 16px;
  background: rgb(255 255 255 / 0.07);
  border: 1px solid rgb(255 255 255 / 0.1);
  color: var(--texto);
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.redes a:hover {
  background: rgb(255 255 255 / 0.14);
}

.redes a:active {
  transform: scale(0.96);
}

@media (max-width: 900px) {
  .parede {
    width: 150%;
    right: -40%;
    opacity: 0.5;
    mask-image: linear-gradient(180deg, transparent 0%, #000 30%, #000 70%, transparent 100%);
    -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 30%, #000 70%, transparent 100%);
  }

  .conteudo {
    grid-template-columns: 1fr;
    padding-top: 112px;
    padding-bottom: 48px;
  }

  .cartao {
    width: 100%;
    max-width: 380px;
  }
}
</style>
