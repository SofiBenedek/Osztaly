import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useOsztondijStore = defineStore('osztondij', () => {
  const osztondij = ref(0)
  const szorzo = ref(0)
  const alap = ref(100000)
  
  function calc() {
    osztondij.value = alap.value * szorzo.value
  }

  return { osztondij, alap,  calc}
})
