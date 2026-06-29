import { useCreateAnecdote } from '../hooks/useAnecdotes'
import { useNotify } from '../NotificationContext'

const AnecdoteForm = () => {
  const createAnecdoteMutation = useCreateAnecdote()
  const notify = useNotify()

  const onCreate = (event) => {
    event.preventDefault()

    const content = event.target.anecdote.value.trim()

    if (!content) {
      return
    }

    createAnecdoteMutation.mutate(content, {
      onSuccess: () => {
        notify(`anecdote '${content}' created`)
        event.target.reset()
      },

      onError: (error) => {
        notify(
          error.message ||
            'too short anecdote, must have length 5 or more'
        )
      },
    })
  }

  return (
    <div>
      <h3>create new</h3>

      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm