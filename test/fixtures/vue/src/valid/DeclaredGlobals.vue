<script setup lang="ts">
const user: App.User = { name: __APP_VERSION__ };
</script>

<template>
  <div>{{ user.name }}</div>
</template>
