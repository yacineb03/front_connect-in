<template>
  <div class="min-h-[80vh] flex items-center justify-center p-6">
    <div class="w-full max-w-md">
      <form @submit.prevent="handleRegister" class="bg-white p-10 border border-gray-100 shadow-xl shadow-blue-900/5 space-y-6" style="border-radius: 9px;">
        <div class="text-center">
          <h2 class="text-3xl font-bold tracking-tight text-gray-900">Inscription</h2>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1">
            <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Prénom</label>
            <input v-model="first_name" placeholder="John" class="w-full bg-gray-50 border border-gray-100 p-4 outline-none text-sm text-gray-900 focus:border-blue-500/50" style="border-radius: 9px;">
          </div>
          <div class="space-y-1">
            <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Nom</label>
            <input v-model="last_name" placeholder="Doe" class="w-full bg-gray-50 border border-gray-100 p-4 outline-none text-sm text-gray-900 focus:border-blue-500/50" style="border-radius: 9px;">
          </div>
        </div>

        <div class="space-y-1">
          <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Pseudo</label>
          <input v-model="pseudo" placeholder="johndoe" class="w-full bg-gray-50 border border-gray-100 p-4 outline-none text-sm text-gray-900 focus:border-blue-500/50" style="border-radius: 9px;">
        </div>

        <div class="space-y-1">
          <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
          <input v-model="email" type="email" placeholder="john@esn.fr" class="w-full bg-gray-50 border border-gray-100 p-4 outline-none text-sm text-gray-900 focus:border-blue-500/50" style="border-radius: 9px;">
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1">
            <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Pass</label>
            <input v-model="password" type="password" placeholder="••••••••" class="w-full bg-gray-50 border border-gray-100 p-4 outline-none text-sm text-gray-900 focus:border-blue-500/50" style="border-radius: 9px;">
          </div>
          <div class="space-y-1">
            <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Confirm</label>
            <input v-model="password_confirmation" type="password" placeholder="••••••••" class="w-full bg-gray-50 border border-gray-100 p-4 outline-none text-sm text-gray-900 focus:border-blue-500/50" style="border-radius: 9px;">
          </div>
        </div>

        <button class="w-full bg-blue-600 text-white p-4 font-bold uppercase text-xs hover:bg-blue-700 transition-all mt-4 shadow-lg shadow-blue-500/20 active:scale-[0.98]" style="border-radius: 9px;">
          Rejoindre le réseau
        </button>

        <router-link to="/login" class="block text-center text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors">
          Déjà membre ? <span class="text-blue-600 underline">Connexion</span>
        </router-link>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const first_name = ref(''), last_name = ref(''), pseudo = ref(''), email = ref(''), password = ref(''), password_confirmation = ref(''), router = useRouter(), auth = useAuthStore()

const handleRegister = async () => {
  const res = await fetch('http://localhost:8888/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ first_name: first_name.value, last_name: last_name.value, pseudo: pseudo.value, email: email.value, password: password.value, password_confirmation: password_confirmation.value })
  })
  const data = await res.json()
  if (res.ok) { auth.setAuth(data.user, data.token); router.push('/') } else { alert(data.message) }
}
</script>
