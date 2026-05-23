<template>
  <div class="slot-wrapper">
    <slot name="s1"></slot>
    <slot name="s2"></slot>
    <slot name="s3"></slot>
  </div>
</template>

<script setup lang="ts" name="Child1">
defineProps({ slotName: { type: String, default: 'default' } })

</script>

<style scoped>
.slot-wrapper {
  display: flex;
  flex-direction: row;
  gap: 16px; /* 可选，控制插槽之间的间距 */
}
</style>