<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const user = computed(() => authStore.user)

const handleLogout = () => {
    authStore.logout()
    router.push('/login')
}
</script>

<template>
    <nav v-if="authStore.token" class="bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16 items-center">
                <router-link to="/" class="group">
                    <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-blue-600 group-hover:from-blue-600 group-hover:to-blue-400 transition-all">Connect'In</span>
                </router-link>

                <div class="hidden md:flex items-center space-x-8">
                    <router-link to="/" class="text-gray-500 hover:text-blue-600 transition-colors duration-200 text-sm font-medium flex items-center space-x-2" active-class="text-blue-600">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span>Accueil</span>
                    </router-link>
                    
                    <router-link to="/profile" class="text-gray-500 hover:text-blue-600 transition-colors duration-200 text-sm font-medium flex items-center space-x-2" active-class="text-blue-600">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>Mon Profil</span>
                    </router-link>
                </div>

                <div class="flex items-center space-x-4">
                    <div class="hidden sm:flex flex-col items-end mr-2">
                        <span class="text-sm font-semibold text-gray-900">{{ user?.name }}</span>
                    </div>

                    <div class="flex items-center space-x-3 bg-gray-50 p-1 border border-gray-100" style="border-radius: 9px;">
                        <router-link to="/profile" class="w-8 h-8 overflow-hidden border border-gray-200 hover:border-blue-500 transition-colors" style="border-radius: 9px;">
                            <img v-if="user?.avatar" :src="user.avatar" class="w-full h-full object-cover" />
                            <div v-else class="w-full h-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold uppercase">
                                {{ user?.pseudo?.charAt(0) }}
                            </div>
                        </router-link>

                        <button @click="handleLogout" class="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200" title="Déconnexion" style="border-radius: 9px;">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </nav>
</template>

<style scoped>
.router-link-active {
    position: relative;
}

.router-link-active::after {
    content: '';
    position: absolute;
    bottom: -21px;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(to right, #2563eb, #22d3ee);
    border-radius: 9999px;
}
</style>
