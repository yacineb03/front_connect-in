<template>
  <div class="max-w-2xl mx-auto space-y-8">
    <div class="bg-white border p-6 shadow-sm space-y-4 r9">
      <textarea v-model="form.content" placeholder="Quoi de neuf ?" class="w-full bg-gray-50 border p-4 outline-none resize-none focus:ring-4 focus:ring-blue-500/5 transition-all min-h-[100px] r9"></textarea>
      <div class="flex justify-between">
        <div class="flex space-x-2">
          <label class="cursor-pointer bg-gray-50 hover:bg-gray-100 p-3 border transition-colors flex items-center space-x-2 text-gray-600 r9">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            <span class="text-xs">{{ fileName || 'Image' }}</span>
            <input type="file" @change="handleFile" class="hidden" accept="image/*">
          </label>
          <button v-if="form.image" @click="form.image=null;fileName=''" class="text-red-500 p-2 hover:bg-red-50 r9">✕</button>
        </div>
        <button @click="send" :disabled="loading" class="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-8 py-3 font-bold text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95 r9">{{ loading ? '...' : 'Publier' }}</button>
      </div>
    </div>

    <div class="grid gap-6">
      <div v-for="p in posts" :key="p.id" class="bg-white border p-6 shadow-sm space-y-4 hover:shadow-md transition-shadow r9">
        <div class="flex justify-between items-center border-b pb-4">
          <div class="flex items-center space-x-3">
            <div class="w-8 h-8 bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs r9">{{ p.user?.pseudo[0] || '?' }}</div>
            <span class="text-sm font-bold text-gray-900">@{{ p.user?.pseudo || 'Deleted' }}</span>
          </div>
          <button v-if="p.user_id==auth.user?.id" @click="del(p.id)" class="text-gray-300 hover:text-red-500">✕</button>
        </div>
        <p class="text-gray-700">{{ p.content }}</p>
        <img v-if="p.image" :src="'http://localhost:8888/storage/'+p.image" class="w-full r9 border">
        <button @click="like(p.id)" class="flex items-center space-x-2 text-xs font-bold p-2 r9" :class="p.likes_count>0?'bg-blue-50 text-blue-600':'text-gray-400 hover:bg-gray-50'">
          <svg class="w-4 h-4" :fill="p.likes_count>0?'currentColor':'none'" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
          <span>{{ p.likes_count }} Likes</span>
        </button>

        <div class="bg-gray-50 p-4 space-y-4 r9">
          <div v-for="c in p.comments" :key="c.id" class="text-sm space-x-2">
            <span class="font-bold text-blue-600">@{{ c.user?.pseudo||'?' }}</span>
            <span class="text-gray-600">{{ c.content }}</span>
          </div>
          <div class="flex space-x-2">
            <input v-model="comText[p.id]" @keyup.enter="comment(p.id)" placeholder="..." class="flex-1 bg-white border p-3 outline-none text-xs r9">
            <button @click="comment(p.id)" class="p-2 text-blue-600 hover:bg-blue-50 r9">➔</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'; import { useAuthStore } from '../stores/auth'
const auth = useAuthStore(), posts = ref([]), comText = ref({}), form = reactive({ content: '', image: null }), fileName = ref(''), loading = ref(false), h = { 'Authorization': `Bearer ${auth.token}`, 'Accept': 'application/json' }

const handleFile = (e) => { const f = e.target.files[0]; if (f) { form.image = f; fileName.value = f.name } }
const get = async () => { const r = await fetch('http://localhost:8888/api/posts', { headers: { ...h, 'Content-Type': 'application/json' } }); posts.value = await r.json() }
const send = async () => { if (!form.content) return; loading.value = true; const fd = new FormData(); fd.append('content', form.content); if (form.image) fd.append('image', form.image); await fetch('http://localhost:8888/api/posts', { method: 'POST', headers: h, body: fd }); Object.assign(form, { content: '', image: null }); fileName.value = ''; loading.value = false; get() }
const like = async (id) => { await fetch(`http://localhost:8888/api/posts/${id}/like`, { method: 'POST', headers: { ...h, 'Content-Type': 'application/json' } }); get() }
const comment = async (id) => { if (!comText.value[id]) return; await fetch('http://localhost:8888/api/comments', { method: 'POST', headers: { ...h, 'Content-Type': 'application/json' }, body: JSON.stringify({ post_id: id, content: comText.value[id] }) }); comText.value[id] = ''; get() }
const del = async (id) => { if (confirm('Supprimer ?')) { await fetch(`http://localhost:8888/api/posts/${id}`, { method: 'DELETE', headers: h }); get() } }
onMounted(() => auth.user && get())
</script>
