import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

export const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',

  actions: {
    initializeAnecdotes: async () => {
      const anecdotes = await anecdoteService.getAll()
      set({ anecdotes })
    },

    vote: async (id) => {
      const anecdote = get().anecdotes.find(
        (anecdote) => anecdote.id === id
      )

      const updatedAnecdote = {
        ...anecdote,
        votes: anecdote.votes + 1,
      }

      const returnedAnecdote =
        await anecdoteService.update(updatedAnecdote)

      set((state) => ({
        anecdotes: state.anecdotes.map((anecdote) =>
          anecdote.id === id ? returnedAnecdote : anecdote
        ),
      }))
    },

    createAnecdote: async (content) => {
      const newAnecdote =
        await anecdoteService.createNew(content)

      set((state) => ({
        anecdotes: state.anecdotes.concat(newAnecdote),
      }))
    },

    removeAnecdote: async (id) => {
      const anecdote = get().anecdotes.find(
        (anecdote) => anecdote.id === id
      )

      if (!anecdote || anecdote.votes !== 0) {
        return
      }

      await anecdoteService.remove(id)

      set((state) => ({
        anecdotes: state.anecdotes.filter(
          (anecdote) => anecdote.id !== id
        ),
      }))
    },

    setFilter: (filter) => {
      set({ filter })
    },
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore(
    (state) => state.anecdotes
  )

  const filter = useAnecdoteStore(
    (state) => state.filter
  )

  return anecdotes
    .filter((anecdote) =>
      anecdote.content
        .toLowerCase()
        .includes(filter.toLowerCase())
    )
    .toSorted(
      (first, second) => second.votes - first.votes
    )
}

export const useFilter = () =>
  useAnecdoteStore((state) => state.filter)

export const useAnecdoteActions = () =>
  useAnecdoteStore((state) => state.actions)