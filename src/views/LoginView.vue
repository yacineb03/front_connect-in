<template>
  <div class="min-h-[80vh] flex items-center justify-center p-6">
    <div class="w-full max-w-sm">
      <form @submit.prevent="handleLogin" class="bg-white p-10 border border-gray-100 shadow-xl shadow-blue-900/5 space-y-8" style="border-radius: 9px;">
        <div class="text-center">
          <h2 class="text-3xl font-bold tracking-tight text-gray-900">Connexion</h2>
        </div>

        <div class="space-y-4">
          <div class="space-y-1">
            <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
            <input v-model="email" type="email" placeholder="votre@email.fr" class="w-full bg-gray-50 border border-gray-100 p-4 outline-none text-sm text-gray-900 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all" style="border-radius: 9px;">
          </div>
          <div class="space-y-1">
            <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Mot de passe</label>
            <input v-model="password" type="password" placeholder="••••••••" class="w-full bg-gray-50 border border-gray-100 p-4 outline-none text-sm text-gray-900 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all" style="border-radius: 9px;">
          </div>
        </div>

        <div class="space-y-4 pt-2">
          <button class="w-full bg-blue-600 text-white p-4 font-bold uppercase text-xs hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]" style="border-radius: 9px;">
            Se connecter
          </button>
          <router-link to="/register" class="block text-center text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors">
            Pas encore de compte ? <span class="text-blue-600 underline">S'inscrire</span>
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const email = ref(''), password = ref(''), router = useRouter(), auth = useAuthStore()

const handleLogin = async () => {
  const res = await fetch('http://localhost:8888/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ email: email.value, password: password.value })
  })
  const data = await res.json()
  if (res.ok) { auth.setAuth(data.user, data.token); router.push('/') } else { alert(data.message) }
}
</script>
