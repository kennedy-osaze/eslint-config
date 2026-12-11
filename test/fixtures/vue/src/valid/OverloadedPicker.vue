<script setup lang="ts">
function pick(value: string): string;
function pick(value: number): number;
function pick(value: number | string): number | string {
    return value;
}

const label = `${pick("a")}-${String(pick(1))}`;
</script>

<template>
  <div>{{ label }}</div>
</template>
