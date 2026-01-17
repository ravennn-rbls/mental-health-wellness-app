<template>
  <nav class="navbar">
    <div class="nav-brand">Wellness App</div>

    <!-- Hamburger toggle -->
    <button class="hamburger" @click="toggleMenu" aria-label="Toggle navigation">
      <span></span><span></span><span></span>
    </button>

    <!-- Navigation links -->
    <ul :class="{ open: menuOpen }" class="nav-links">
      <li><router-link to="/" @click="closeMenu">Home</router-link></li>
      <li><router-link to="/breathing" @click="closeMenu">Breathing</router-link></li>
      <li><router-link to="/wellness" @click="closeMenu">Wellness</router-link></li>
      <li><router-link to="/ai-support" @click="closeMenu">AI Support</router-link></li>
    </ul>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}
</script>

<style scoped>
.navbar {
  background: linear-gradient(90deg, #3b82f6, #10b981);
  padding: 1rem 2rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: white;
  position: relative;
}

.nav-brand {
  font-weight: 600;
  font-size: 1.2rem;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  align-items: center;
}

.nav-links li a {
  text-decoration: none;
  color: white;
  font-weight: 600;
}

/* Hamburger button */
.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
}
.hamburger span {
  width: 25px;
  height: 3px;
  background: white;
  border-radius: 2px;
  transition: all 0.3s ease;
}

/* Mobile styles */
@media (max-width: 768px) {
  .hamburger {
    display: flex;
  }
  .nav-links {
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    background: #3b82f6;
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
    border-radius: 0 0 12px 12px;
    display: none;
    text-align: center;
  }
  .nav-links.open {
    display: flex;
  }
}
</style>
