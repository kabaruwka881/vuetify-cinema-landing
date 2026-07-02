<template>
  <v-card class="h-100 d-flex flex-column" rounded="lg" variant="tonal">
    <v-card-item>
      <template #prepend>
        <v-avatar :color="statusMeta.color" variant="tonal">
          <v-icon :icon="statusMeta.icon" />
        </v-avatar>
      </template>

      <v-card-title class="text-wrap">{{ movie.title }}</v-card-title>
      <v-card-subtitle>{{ movie.genre }} · {{ movie.year }}</v-card-subtitle>
    </v-card-item>

    <v-card-text class="flex-grow-1">
      <v-chip class="mb-3" :color="statusMeta.color" label size="small" variant="flat">
        {{ statusMeta.title }}
      </v-chip>

      <div v-if="movie.status === 'watched'" class="mb-2">
        <v-rating :model-value="movie.rating" active-color="amber" color="grey-lighten-1" density="compact" readonly size="small" />
      </div>

      <p v-if="movie.notes" class="text-body-2 text-medium-emphasis">{{ movie.notes }}</p>
      <p v-else class="text-body-2 text-disabled font-italic">Без заметок</p>
    </v-card-text>

    <v-divider />

    <v-card-actions>
      <v-btn prepend-icon="mdi-pencil" size="small" variant="text" @click="$emit('edit', movie)">
        Изменить
      </v-btn>
      <v-spacer />
      <v-btn color="error" icon="mdi-delete-outline" size="small" variant="text" @click="$emit('remove', movie)" />
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { type Movie, STATUS_OPTIONS } from '@/types/movie'

  const props = defineProps<{ movie: Movie }>()

  defineEmits<{
    edit: [movie: Movie]
    remove: [movie: Movie]
  }>()

  const statusMeta = computed(
    () => STATUS_OPTIONS.find(s => s.value === props.movie.status) ?? STATUS_OPTIONS[0],
  )
</script>
