import {
  createContext,
  useContext,
  useReducer,
  useRef,
} from 'react'

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SET_NOTIFICATION':
      return action.payload

    case 'CLEAR_NOTIFICATION':
      return null

    default:
      return state
  }
}

const NotificationContext = createContext()

export const NotificationContextProvider = ({ children }) => {
  const [notification, notificationDispatch] = useReducer(
    notificationReducer,
    null
  )

  return (
    <NotificationContext.Provider
      value={[notification, notificationDispatch]}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotificationValue = () => {
  const [notification] = useContext(NotificationContext)

  return notification
}

export const useNotify = () => {
  const [, notificationDispatch] = useContext(
    NotificationContext
  )

  const timeoutId = useRef(null)

  const notify = (message, seconds = 5) => {
    if (timeoutId.current) {
      clearTimeout(timeoutId.current)
    }

    notificationDispatch({
      type: 'SET_NOTIFICATION',
      payload: message,
    })

    timeoutId.current = setTimeout(() => {
      notificationDispatch({
        type: 'CLEAR_NOTIFICATION',
      })

      timeoutId.current = null
    }, seconds * 1000)
  }

  return notify
}

export default NotificationContext