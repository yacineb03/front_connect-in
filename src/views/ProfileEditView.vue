<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
    <div v-if="auth.user" class="max-w-md w-full bg-white p-10 shadow-xl border border-gray-100 space-y-8" style="border-radius: 9px;">
      <div class="text-center">
        <h2 class="text-2xl font-black text-blue-600 uppercase italic">Paramètres</h2>
      </div>
      
      <div class="space-y-4">
        <input v-model="form.first_name" placeholder="PRÉNOM" class="w-full bg-gray-50 p-4 outline-none text-xs font-bold border-2 border-transparent focus:border-blue-600/10 transition-all" style="border-radius: 9px;">
        <input v-model="form.last_name" placeholder="NOM" class="w-full bg-gray-50 p-4 outline-none text-xs font-bold border-2 border-transparent focus:border-blue-600/10 transition-all" style="border-radius: 9px;">
        <input v-model="form.pseudo" placeholder="PSEUDO" class="w-full bg-gray-50 p-4 outline-none text-xs font-bold border-2 border-transparent focus:border-blue-600/10 transition-all" style="border-radius: 9px;">
      </div>

      <div class="pt-4 border-t border-gray-50">
        <p class="text-[9px] font-black text-gray-400 mb-3 uppercase tracking-widest px-4">Sécurité (Laisser vide pour garder l'actuel)</p>
        <input v-model="form.password" type="password" placeholder="NOUVEAU MOT DE PASSE" class="w-full bg-gray-50 p-4 outline-none text-xs font-bold" style="border-radius: 9px;">
      </div>

      <div class="space-y-4">
        <button @click="save" class="w-full bg-blue-600 text-white p-4 font-black uppercase text-xs hover:bg-black transition-all shadow-lg active:scale-95 shadow-blue-500/20" style="border-radius: 9px;">Mettre à jour</button>
        <RouterLink to="/profile" class="block text-center text-[10px] font-black text-gray-400 underline uppercase tracking-widest">Annuler</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'; import { useAuthStore } from '../stores/auth'; import { useRouter } from 'vue-router'
const auth = useAuthStore(), router = useRouter()
const form = reactive({ first_name: '', last_name: '', pseudo: '', password: '' })

onMounted(() => { if (auth.user) { form.first_name = auth.user.first_name; form.last_name = auth.user.last_name; form.pseudo = auth.user.pseudo } })

const save = async () => {
  const r = await fetch('http://localhost:8888/api/me', {
    method: 'PATCH',
    headers: { 'Authorization': `Bearer ${auth.token}`, 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(form)
  })
  if (r.ok) {
    const updatedUser = await r.json()
    auth.setAuth(updatedUser, auth.token)
    router.push('/profile')
    alert("Compte mis à jour avec succès !")
  }
}
</script>
