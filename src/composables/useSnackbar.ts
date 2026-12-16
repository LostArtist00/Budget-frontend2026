import { ref } from 'vue'

// module-level refs = one shared snackbar for the whole app, rendered in App.vue
const visible = ref(false)
const message = ref('')
const color = ref<'success' | 'error'>('success')

export function useSnackbar() {
  function show(text: string, tone: 'success' | 'error' = 'success') {
    message.value = text
    color.value = tone
    visible.value = true
  }

  return { visible, message, color, show }
}