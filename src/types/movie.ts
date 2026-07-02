export type MovieStatus = 'planned' | 'watching' | 'watched'

export interface Movie {
  id: string
  title: string
  genre: string
  year: number
  status: MovieStatus
  rating: number
  notes: string
}

export const STATUS_OPTIONS: {
  value: MovieStatus
  title: string
  color: string
  icon: string
}[] = [
  { value: 'planned', title: 'В планах', color: 'info', icon: 'mdi-bookmark-outline' },
  { value: 'watching', title: 'Смотрю', color: 'warning', icon: 'mdi-play-circle-outline' },
  { value: 'watched', title: 'Просмотрено', color: 'success', icon: 'mdi-check-circle-outline' },
]

export const GENRES = [
  'Боевик',
  'Драма',
  'Комедия',
  'Фантастика',
  'Триллер',
  'Ужасы',
  'Мелодрама',
  'Документальный',
  'Анимация',
]
