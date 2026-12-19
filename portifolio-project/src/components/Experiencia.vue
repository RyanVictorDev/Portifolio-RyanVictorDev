<template>
  <section
    id="experiencia"
    class="secao faixa"
  >
    <div class="container">
      <h2 class="secao-titulo">
        Experiência
      </h2>
      <ol class="linha-tempo">
        <li
          v-for="e in experiencias"
          :key="e.onde"
        >
          <div class="quando">
            <p class="onde">
              {{ e.onde }}
            </p>
            <p class="periodo">
              {{ e.quando }}
            </p>
          </div>
          <div>
            <h3>{{ e.cargo }}</h3>
            <ul>
              <li
                v-for="f in e.feitos"
                :key="f"
              >
                {{ f }}
              </li>
            </ul>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <section
    id="stack"
    class="secao"
  >
    <div class="container">
      <h2 class="secao-titulo">
        Stack
      </h2>
      <p class="secao-intro">
        O que eu uso no dia a dia, separado pela parte do produto em que entra.
      </p>
      <div class="grupos">
        <div
          v-for="g in stack"
          :key="g.grupo"
          class="grupo"
        >
          <h3>{{ g.grupo }}</h3>
          <ul>
            <li
              v-for="item in g.itens"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { experiencias, stack } from '@/data'
</script>

<style scoped>
.faixa {
  background:
    radial-gradient(60% 50% at 85% 0%, rgb(195 166 255 / 0.08), transparent 70%),
    var(--ameixa);
  border-block: 1px solid var(--linha);
}

.linha-tempo {
  list-style: none;
  margin: 56px 0 0;
  padding: 0;
}

.linha-tempo > li {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 32px;
  padding-block: 36px;
  border-top: 1px solid var(--linha);
}

.onde {
  font: 700 24px/1.2 var(--display);
}

.periodo {
  margin-top: 6px;
  color: var(--nevoa);
  font-size: 15px;
}

.linha-tempo h3 {
  font-size: 24px;
  font-weight: 600;
  color: var(--lilas);
}

.linha-tempo ul {
  margin: 14px 0 0;
  padding-left: 20px;
  display: grid;
  gap: 8px;
  max-width: 64ch;
  color: #d6d0e6;
}

.linha-tempo ul li::marker {
  color: var(--nevoa);
}

.grupos {
  margin-top: 56px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 40px 32px;
}

.grupo h3 {
  font-size: 15px;
  font-family: var(--corpo);
  font-weight: 600;
  letter-spacing: 0;
  color: var(--nevoa);
  padding-bottom: 14px;
  border-bottom: 1px solid var(--linha);
}

.grupo ul {
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
  display: grid;
  gap: 10px;
  font: 600 clamp(20px, 2vw, 24px)/1.25 var(--display);
}

@media (max-width: 900px) {
  .linha-tempo > li {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .grupos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
