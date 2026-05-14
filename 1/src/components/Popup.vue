<script setup>
defineProps({
  open: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])
</script>

<template>
  <Teleport to="#modals">
    <div v-if="open" class="overlay" @click.self="emit('close')">
      <div class="popup">
        <button class="close-btn" @click="emit('close')">×</button>
        <slot />
      </div>
    </div>
  </Teleport>
</template>
