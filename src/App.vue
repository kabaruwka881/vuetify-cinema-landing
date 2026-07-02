<template>
  <v-app>
    <v-app-bar color="primary" flat>
      <v-app-bar-title>
        <v-icon class="mr-2" icon="mdi-filmstrip" />
        Кинотека
      </v-app-bar-title>

      <template #append>
        <v-btn
          :icon="theme.global.current.value.dark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
          @click="toggleTheme"
        />
      </template>
    </v-app-bar>

    <v-main>
      <v-container class="py-6" max-width="1100">
        <v-row class="mb-4" dense>
          <v-col v-for="card in statCards" :key="card.label" cols="6" md="3">
            <v-card :color="card.color" rounded="lg" variant="tonal">
              <v-card-text class="d-flex align-center">
                <v-icon class="mr-3" :icon="card.icon" size="32" />
                <div>
                  <div class="text-h5 font-weight-bold">{{ card.value }}</div>
                  <div class="text-caption">{{ card.label }}</div>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <div class="d-flex align-center mb-4">
          <h2 class="text-h6">Мои фильмы</h2>
          <v-spacer />
          <v-btn color="primary" prepend-icon="mdi-plus" variant="flat" @click="openAdd">
            Добавить
          </v-btn>
        </div>

        <MovieList :movies="movies" @edit="openEdit" @remove="askRemove" />
      </v-container>
    </v-main>

    <MovieDialog v-model="dialog" :editing="editing" @save="handleSave" />

    <v-dialog v-model="confirmDelete" max-width="380">
      <v-card rounded="lg">
        <v-card-title class="text-h6 pa-4">Удалить фильм?</v-card-title>
        <v-card-text>
          Фильм «{{ toDelete?.title }}» будет удалён без возможности восстановления.
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" @click="confirmDelete = false">Отмена</v-btn>
          <v-btn color="error" variant="flat" @click="confirmRemove">Удалить</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="2500">
      {{ snackbar.text }}
    </v-snackbar>
  </v-app>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import { useTheme } from 'vuetify'
  import MovieDialog from '@/components/MovieDialog.vue'
  import MovieList from '@/components/MovieList.vue'
  import { useMovies } from '@/composables/useMovies'
  import type { Movie } from '@/types/movie'

  const theme = useTheme()
  const { movies, stats, addMovie, updateMovie, removeMovie } = useMovies()

  function toggleTheme () {
    theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
  }

  const statCards = computed(() => [
    { label: 'Всего', value: stats.value.total, icon: 'mdi-movie-outline', color: 'primary' },
    { label: 'В планах', value: stats.value.planned, icon: 'mdi-bookmark-outline', color: 'info' },
    { label: 'Смотрю', value: stats.value.watching, icon: 'mdi-play-circle-outline', color: 'warning' },
    { label: 'Просмотрено', value: stats.value.watched, icon: 'mdi-check-circle-outline', color: 'success' },
  ])

  const dialog = ref(false)
  const editing = ref<Movie | null>(null)

  function openAdd () {
    editing.value = null
    dialog.value = true
  }

  function openEdit (movie: Movie) {
    editing.value = movie
    dialog.value = true
  }

  function handleSave (data: Omit<Movie, 'id'>) {
    if (editing.value) {
      updateMovie(editing.value.id, data)
      notify('Фильм обновлён', 'info')
    } else {
      addMovie(data)
      notify('Фильм добавлен', 'success')
    }
  }

  const confirmDelete = ref(false)
  const toDelete = ref<Movie | null>(null)

  function askRemove (movie: Movie) {
    toDelete.value = movie
    confirmDelete.value = true
  }

  function confirmRemove () {
    if (toDelete.value) {
      removeMovie(toDelete.value.id)
      notify('Фильм удалён', 'error')
    }
    confirmDelete.value = false
  }

  const snackbar = ref({ show: false, text: '', color: 'success' })

  function notify (text: string, color: string) {
    snackbar.value = { show: true, text, color }
  }
</script>
