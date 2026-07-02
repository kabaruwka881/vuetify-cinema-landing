<template>
  <div>
    <v-row align="center" class="mb-2" dense>
      <v-col cols="12" sm="6" md="5">
        <v-text-field
          v-model="search"
          clearable
          density="comfortable"
          hide-details
          label="Поиск по названию"
          prepend-inner-icon="mdi-magnify"
          variant="solo-filled"
        />
      </v-col>
      <v-col cols="12" sm="6" md="7">
        <v-chip-group v-model="statusFilter" mandatory selected-class="text-primary">
          <v-chip filter :value="null" variant="outlined">Все</v-chip>
          <v-chip
            v-for="option in STATUS_OPTIONS"
            :key="option.value"
            filter
            :prepend-icon="option.icon"
            :value="option.value"
            variant="outlined"
          >
            {{ option.title }}
          </v-chip>
        </v-chip-group>
      </v-col>
    </v-row>

    <v-row v-if="filteredMovies.length">
      <v-col v-for="movie in filteredMovies" :key="movie.id" cols="12" md="4" sm="6">
        <MovieCard :movie="movie" @edit="$emit('edit', $event)" @remove="$emit('remove', $event)" />
      </v-col>
    </v-row>

    <v-sheet v-else class="py-12 text-center" color="transparent">
      <v-icon color="medium-emphasis" icon="mdi-movie-search-outline" size="64" />
      <p class="text-h6 mt-4">Ничего не найдено</p>
      <p class="text-body-2 text-medium-emphasis">
        Измените фильтры или добавьте новый фильм.
      </p>
    </v-sheet>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import MovieCard from '@/components/MovieCard.vue'
  import { type Movie, type MovieStatus, STATUS_OPTIONS } from '@/types/movie'

  const props = defineProps<{ movies: Movie[] }>()

  defineEmits<{
    edit: [movie: Movie]
    remove: [movie: Movie]
  }>()

  const search = ref('')
  const statusFilter = ref<MovieStatus | null>(null)

  const filteredMovies = computed(() => {
    const query = search.value.trim().toLowerCase()
    return props.movies.filter(movie => {
      const matchesSearch = !query || movie.title.toLowerCase().includes(query)
      const matchesStatus = !statusFilter.value || movie.status === statusFilter.value
      return matchesSearch && matchesStatus
    })
  })
</script>
