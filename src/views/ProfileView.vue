<template>
  <div class="max-w-2xl mx-auto space-y-8">
    <div v-if="auth.user" class="relative group">
      <div class="relative bg-white border border-gray-100 p-8 shadow-sm group-hover:shadow-md transition-shadow" style="border-radius: 9px;">
        <div class="flex items-center space-x-6">
          <div class="w-24 h-24 bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-4xl font-bold text-white shadow-lg shadow-blue-500/20" style="border-radius: 9px;">
            {{ auth.user.first_name[0] }}
          </div>
          <div class="flex-1">
            <h2 class="text-3xl font-bold text-gray-900">{{ auth.user.first_name }} {{ auth.user.last_name }}</h2>
            <div class="flex items-center space-x-2 mt-1">
              <span class="px-2 py-1 bg-gray-100 text-xs font-medium text-gray-600" style="border-radius: 9px;">@{{ auth.user.pseudo }}</span>
              <span class="text-gray-400 text-xs">•</span>
              <span class="text-gray-400 text-xs">{{ auth.user.email }}</span>
            </div>
          </div>
          <div class="flex flex-col space-y-2">
            <RouterLink to="/profile/edit" class="px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-100 text-xs font-bold uppercase tracking-wider transition-all text-center text-gray-700" style="border-radius: 9px;">
              Modifier
            </RouterLink>
            <button @click="del" class="px-4 py-2 bg-red-50 hover:bg-red-100 border border-red-100 text-red-600 text-xs font-bold uppercase tracking-wider transition-all" style="border-radius: 9px;">
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="space-y-4">
      <h3 class="text-lg font-bold flex items-center space-x-2 px-2 text-gray-900">
        <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        <span>Mes Publications ({{ myPosts.length }})</span>
      </h3>
      
      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
      </div>

      <div v-else-if="myPosts.length > 0" class="grid gap-6">
        <div v-for="p in myPosts" :key="p.id" class="bg-white border border-gray-100 p-6 shadow-sm space-y-4" style="border-radius: 9px;">
          <p class="text-gray-700">{{ p.content }}</p>
          <img v-if="p.image" :src="'http://localhost:8888/storage/' + p.image" class="w-full h-auto border border-gray-50" style="border-radius: 9px;">
          <div class="flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            <span>{{ new Date(p.created_at).toLocaleDateString() }}</span>
            <button @click="delPost(p.id)" class="text-red-400 hover:text-red-600">Supprimer</button>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-12 bg-gray-50 border border-dashed border-gray-200" style="border-radius: 9px;">
        <p class="text-gray-400 text-sm italic">Vous n'avez pas encore publié de contenu.</p>
        <RouterLink to="/" class="text-blue-600 text-xs font-bold uppercase mt-2 block hover:underline">Créer un post</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()
const myPosts = ref([])
const loading = ref(false)

const getMyPosts = async () => {
  loading.value = true
  try {
    const r = await fetch('http://localhost:8888/api/posts', {
      headers: { 'Authorization': `Bearer ${auth.token}`, 'Accept': 'application/json' }
    })
    const allPosts = await r.json()
    myPosts.value = allPosts.filter(p => p.user_id === auth.user.id)
  } finally {
    loading.value = false
  }
}

const delPost = async (id) => {
  if (confirm('Supprimer ce post ?')) {
    await fetch(`http://localhost:8888/api/posts/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${auth.token}`, 'Accept': 'application/json' }
    })
    getMyPosts()
  }
}

const del = async () => { 
  if (confirm("Supprimer ton compte définitivement ?")) { 
    await fetch('http://localhost:8888/api/me', { 
      method: 'DELETE', 
      headers: { 'Authorization': `Bearer ${auth.token}` } 
    })
    auth.logout()
    router.push('/register') 
  } 
}

onMounted(() => {
  if (auth.user) getMyPosts()
})
</script>
