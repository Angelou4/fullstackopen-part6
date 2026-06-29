import {
  useAnecdotes,
  useAnecdoteActions,
} from '../store'
import { useNotificationActions } from '../notificationStore'

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const { vote, removeAnecdote } = useAnecdoteActions()
  const { showNotification } = useNotificationActions()

  const voteFor = async (anecdote) => {
    await vote(anecdote.id)
    showNotification(`you voted '${anecdote.content}'`)
  }

  const remove = async (anecdote) => {
    const confirmed = window.confirm(
      `Remove anecdote '${anecdote.content}'?`
    )

    if (!confirmed) {
      return
    }

    await removeAnecdote(anecdote.id)
    showNotification(`you removed '${anecdote.content}'`)
  }

  return (
    <div>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>

          <div>
            has {anecdote.votes}

            <button onClick={() => voteFor(anecdote)}>
              vote
            </button>

            {anecdote.votes === 0 && (
              <button onClick={() => remove(anecdote)}>
                remove
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList