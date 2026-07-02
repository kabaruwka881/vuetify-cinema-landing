import { computed, ref, watch } from 'vue'
import type { Movie } from '@/types/movie'

const STORAGE_KEY = 'kinoteka-movies'

const SEED_MOVIES: Movie[] = [
  {
    id: 'seed-1',
    title: 'Начало',
    genre: 'Фантастика',
    year: 2010,
    status: 'watched',
    rating: 5,
    notes: 'Сон во сне — надо пересмотреть внимательнее.',
  },
  {
    id: 'seed-2',
    title: 'Волк с Уолл-стрит',
    genre: 'Драма',
    year: 2013,
    status: 'watching',
    rating: 0,
    notes: '',
  },
  {
    id: 'seed-3',
    title: 'Дюна: Часть вторая',
    genre: 'Фантастика',
    year: 2024,
    status: 'planned',
    rating: 0,
    notes: 'Сначала пересмотреть первую часть.',
  },
]

function loadMovies (): Movie[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Movie[]) : SEED_MOVIES
  } catch {
    return SEED_MOVIES
  }
}

const movies = ref<Movie[]>(loadMovies())

watch(
  movies,
  value => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)),
  { deep: true },
)

export function useMovies () {
  function addMovie (data: Omit<Movie, 'id'>) {
    movies.value.push({ ...data, id: crypto.randomUUID() })
  }

  function updateMovie (id: string, data: Omit<Movie, 'id'>) {
    const index = movies.value.findIndex(m => m.id === id)
    if (index !== -1) {
      movies.value[index] = { ...data, id }
    }
  }

  function removeMovie (id: string) {
    movies.value = movies.value.filter(m => m.id !== id)
  }

  const stats = computed(() => ({
    total: movies.value.length,
    planned: movies.value.filter(m => m.status === 'planned').length,
    watching: movies.value.filter(m => m.status === 'watching').length,
    watched: movies.value.filter(m => m.status === 'watched').length,
  }))

  return { movies, stats, addMovie, updateMovie, removeMovie }
}
