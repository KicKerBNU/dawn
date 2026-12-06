<script setup lang="ts">
import type { DataColumn } from './table'

defineProps<{
  columns: DataColumn[]
  rows: Array<{ id: string } & Record<string, string>>
}>()
</script>

<template>
  <div class="overflow-x-auto">
    <table class="w-full text-left text-14">
      <thead>
        <tr class="border-b border-grey-50 text-grey-200">
          <th v-for="column in columns" :key="column.key" class="px-100 py-100 font-semibold">{{ column.label }}</th>
          <th v-if="$slots.actions" class="px-100 py-100"><span class="sr-only">Actions</span></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.id" class="border-b border-grey-50 last:border-b-0">
          <td v-for="column in columns" :key="column.key" class="px-100 py-150 text-grey-500">{{ row[column.key] }}</td>
          <td v-if="$slots.actions" class="px-100 py-150 text-right">
            <slot name="actions" :row="row" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
