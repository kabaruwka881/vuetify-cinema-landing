<template>
  <v-dialog :model-value="modelValue" max-width="520" @update:model-value="$emit('update:modelValue', $event)">
    <v-card rounded="lg">
      <v-card-title class="text-h6 pa-4">
        {{ isEdit ? 'Редактировать фильм' : 'Добавить фильм' }}
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-4">
        <v-form ref="formRef" @submit.prevent="save">
          <v-text-field
            v-model="form.title"
            class="mb-2"
            label="Название"
            prepend-inner-icon="mdi-movie-open-outline"
            :rules="[rules.required]"
            variant="outlined"
          />

          <v-row dense>
            <v-col cols="12" sm="7">
              <v-select
                v-model="form.genre"
                :items="GENRES"
                label="Жанр"
                prepend-inner-icon="mdi-shape-outline"
                :rules="[rules.required]"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" sm="5">
              <v-text-field
                v-model.number="form.year"
                label="Год"
                :rules="[rules.year]"
                type="number"
                variant="outlined"
              />
            </v-col>
          </v-row>

          <v-select
            v-model="form.status"
            class="mb-2"
            item-title="title"
            item-value="value"
            :items="STATUS_OPTIONS"
            label="Статус"
            prepend-inner-icon="mdi-eye-outline"
            variant="outlined"
          />

          <div v-if="form.status === 'watched'" class="d-flex align-center mb-4">
            <span class="text-body-2 mr-3">Оценка:</span>
            <v-rating v-model="form.rating" active-color="amber" color="grey" density="comfortable" hover />
          </div>

          <v-textarea
            v-model="form.notes"
            auto-grow
            label="Заметки"
            prepend-inner-icon="mdi-note-text-outline"
            rows="2"
            variant="outlined"
          />
        </v-form>
      </v-card-text>

      <v-divider />

      <v-card-actions class="pa-4">
        <v-spacer />
        <v-btn variant="text" @click="$emit('update:modelValue', false)">Отмена</v-btn>
        <v-btn color="primary" variant="flat" @click="save">Сохранить</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
  import { reactive, ref, watch } from 'vue'
  import { GENRES, type Movie, STATUS_OPTIONS } from '@/types/movie'

  const props = defineProps<{
    modelValue: boolean
    editing: Movie | null
  }>()

  const emit = defineEmits<{
    'update:modelValue': [value: boolean]
    save: [value: Omit<Movie, 'id'>]
  }>()

  const formRef = ref()

  function emptyForm (): Omit<Movie, 'id'> {
    return { title: '', genre: '', year: new Date().getFullYear(), status: 'planned', rating: 0, notes: '' }
  }

  const form = reactive<Omit<Movie, 'id'>>(emptyForm())

  const isEdit = ref(false)

  const rules = {
    required: (v: string) => !!v || 'Обязательное поле',
    year: (v: number) => (v >= 1888 && v <= 2100) || 'Введите корректный год',
  }

  watch(
    () => props.modelValue,
    open => {
      if (!open) return
      isEdit.value = !!props.editing
      Object.assign(form, props.editing ? { ...props.editing } : emptyForm())
      formRef.value?.resetValidation()
    },
  )

  async function save () {
    const { valid } = await formRef.value.validate()
    if (!valid) return
    emit('save', { ...form })
    emit('update:modelValue', false)
  }
</script>
