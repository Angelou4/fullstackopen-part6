import { beforeEach, describe, expect, test, vi } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useAnecdoteStore, useAnecdotes } from './store'
import anecdoteService from './services/anecdotes'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

const anecdotes = [
  {
    id: '1',
    content: 'First test anecdote',
    votes: 4,
  },
  {
    id: '2',
    content: 'Second test anecdote',
    votes: 2,
  },
]

describe('anecdote store', () => {
  beforeEach(() => {
    useAnecdoteStore.setState({
      anecdotes: [],
      filter: '',
    })

    vi.clearAllMocks()
  })

  test('state is initialized with anecdotes returned by backend', async () => {
    anecdoteService.getAll.mockResolvedValue(anecdotes)

    const { initializeAnecdotes } =
      useAnecdoteStore.getState().actions

    await initializeAnecdotes()

    expect(anecdoteService.getAll).toHaveBeenCalledOnce()

    expect(
      useAnecdoteStore.getState().anecdotes
    ).toEqual(anecdotes)
  })

  test('useAnecdotes returns anecdotes sorted by votes', () => {
    const unsortedAnecdotes = [
        {
        id: '1',
        content: 'Least popular anecdote',
        votes: 1,
        },
        {
        id: '2',
        content: 'Most popular anecdote',
        votes: 10,
        },
        {
        id: '3',
        content: 'Second most popular anecdote',
        votes: 5,
        },
    ]

    useAnecdoteStore.setState({
        anecdotes: unsortedAnecdotes,
    })

    const { result } = renderHook(() => useAnecdotes())

    expect(result.current.map((anecdote) => anecdote.id))
        .toEqual(['2', '3', '1'])
  })
  test('useAnecdotes returns anecdotes matching the filter', () => {
    const anecdotes = [
        {
        id: '1',
        content: 'React is a JavaScript library',
        votes: 2,
        },
        {
        id: '2',
        content: 'Zustand manages global state',
        votes: 5,
        },
        {
        id: '3',
        content: 'JavaScript can be confusing',
        votes: 1,
        },
    ]

    useAnecdoteStore.setState({
        anecdotes,
        filter: 'zustand',
    })

    const { result } = renderHook(() => useAnecdotes())

    expect(result.current).toEqual([
        {
        id: '2',
        content: 'Zustand manages global state',
        votes: 5,
        },
    ])
    })

  test('filter is case insensitive', () => {
    const anecdotes = [
        {
        id: '1',
        content: 'React is a JavaScript library',
        votes: 2,
        },
        {
        id: '2',
        content: 'Zustand manages global state',
        votes: 5,
        },
    ]

    useAnecdoteStore.setState({
        anecdotes,
        filter: 'REACT',
    })

    const { result } = renderHook(() => useAnecdotes())

    expect(result.current.map((anecdote) => anecdote.id))
        .toEqual(['1'])
    })

  test('voting increases the votes of an anecdote', async () => {
    const initialAnecdotes = [
        {
        id: '1',
        content: 'A test anecdote',
        votes: 3,
        },
    ]

    const updatedAnecdote = {
        id: '1',
        content: 'A test anecdote',
        votes: 4,
    }

    useAnecdoteStore.setState({
        anecdotes: initialAnecdotes,
        filter: '',
    })

    anecdoteService.update.mockResolvedValue(updatedAnecdote)

    const { vote } = useAnecdoteStore.getState().actions

    await vote('1')

    expect(anecdoteService.update).toHaveBeenCalledWith(
        updatedAnecdote
    )

    expect(
        useAnecdoteStore.getState().anecdotes[0].votes
    ).toBe(4)
    })

})