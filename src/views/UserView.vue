<template>
  <div class="min-h-screen bg-neutral-50 flex items-center justify-center p-6 font-sans">
    <div v-if="user" class="bg-white p-10 shadow-xl border border-neutral-100 w-full max-w-sm text-center space-y-6 italic uppercase font-black" style="border-radius: 9px;">
      <div class="w-16 h-16 bg-blue-50 text-blue-600 mx-auto flex items-center justify-center text-2xl font-black italic" style="border-radius: 9px;">{{ user.first_name[0] }}</div>
      <h2 class="text-xl tracking-tighter">{{ user.first_name }} {{ user.last_name }}</h2>
      <div class="space-y-3 pt-4 border-t border-neutral-50">
        <p class="text-[9px] text-neutral-400">PUBLICATIONS :</p>
        <div v-for="p in user.posts" :key="p.id" class="p-3 bg-neutral-50 text-[10px] normal-case font-medium text-neutral-600" style="border-radius: 9px;">{{ p.content }}</div>
      </div>
      <RouterLink to="/" class="block text-[10px] text-blue-600 underline">← Retour</RouterLink>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'; import { useRoute } from 'vue-router'; import { useAuthStore } from '../stores/auth'
const route = useRoute(), auth = useAuthStore(), user = ref(null), h = { 'Authorization': `Bearer ${auth.token}` }
const fetchU = async () => { const r = await fetch(`http://localhost:8888/api/users/${route.params.id}`, { headers: h }); if (r.ok) user.value = await r.json() }
onMounted(fetchU)
</script>
