<template>
  <section
    id="contato"
    class="secao contato"
  >
    <div class="container">
      <h2 class="titulo">
        Tem um projeto em mente?
      </h2>
      <p class="secao-intro">
        Site, sistema, app ou aquela ideia que ainda não saiu do papel. Me manda uma mensagem e eu respondo rápido.
      </p>

      <div class="acoes">
        <button
          class="botao botao-cheio email"
          type="button"
          :aria-label="copiado ? 'E-mail copiado' : `Copiar e-mail ${contato.email}`"
          @click="copiar"
        >
          <Icone
            :nome="copiado ? 'ok' : 'copiar'"
            :tamanho="20"
          />
          <span>{{ copiado ? 'E-mail copiado' : contato.email }}</span>
        </button>
        <a
          class="botao botao-vazado"
          :href="`mailto:${contato.email}`"
        >
          <Icone
            nome="email"
            :tamanho="18"
          />
          Escrever e-mail
        </a>
        <a
          class="botao botao-vazado"
          :href="contato.linkedin"
          target="_blank"
          rel="noopener"
        >
          <Icone
            nome="linkedin"
            :tamanho="16"
          />
          LinkedIn
        </a>
        <a
          class="botao botao-vazado"
          :href="contato.github"
          target="_blank"
          rel="noopener"
        >
          <Icone
            nome="github"
            :tamanho="18"
          />
          GitHub
        </a>
      </div>
    </div>

    <footer class="container rodape">
      <p>Ryan Victor, {{ ano }}</p>
      <p>Feito com Vue e um vidro que entorta de verdade.</p>
    </footer>

    <Transition name="aviso">
      <div
        v-if="copiado"
        v-liquid="{ radius: 20, bezel: 14, depth: 24, dispersion: 4, blur: 0.4 }"
        class="aviso liquid"
        role="status"
      >
        <Icone
          nome="ok"
          :tamanho="18"
        />
        E-mail copiado. É só colar.
      </div>
    </Transition>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icone from './Icone.vue'
import { contato } from '@/data'

const ano = new Date().getFullYear()
const copiado = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copiar () {
  try {
    await navigator.clipboard.writeText(contato.email)
    copiado.value = true
    clearTimeout(timer)
    timer = setTimeout(() => { copiado.value = false }, 2600)
  } catch {
    window.location.href = `mailto:${contato.email}`
  }
}
</script>

<style scoped>
.contato {
  position: relative;
  padding-bottom: 40px;
  background:
    radial-gradient(70% 60% at 20% 100%, rgb(195 166 255 / 0.12), transparent 70%),
    radial-gradient(40% 40% at 90% 80%, rgb(246 195 106 / 0.07), transparent 70%);
}

.titulo {
  max-width: 12ch;
  font-size: clamp(52px, 9vw, 128px);
  font-weight: 800;
  line-height: 0.92;
  letter-spacing: -0.045em;
  font-variation-settings: 'opsz' 96;
}

.acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 40px;
}

.email {
  min-height: 56px;
  padding: 0 26px;
  font-size: 17px;
  min-width: 270px;
  justify-content: center;
}

.rodape {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: clamp(96px, 14vw, 180px);
  padding-top: 24px;
  border-top: 1px solid var(--linha);
  color: var(--nevoa);
  font-size: 14px;
}

.aviso {
  position: fixed;
  left: 50%;
  bottom: 20px;
  z-index: 60;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  border-radius: 20px;
  font-weight: 500;
  translate: -50% 0;
}

.aviso.liquid {
  --glass-tint: color-mix(in srgb, var(--ameixa) 74%, transparent);
}

.aviso-enter-active,
.aviso-leave-active {
  transition: opacity 0.25s ease, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.aviso-enter-from,
.aviso-leave-to {
  opacity: 0;
  transform: translateY(14px);
}
</style>
