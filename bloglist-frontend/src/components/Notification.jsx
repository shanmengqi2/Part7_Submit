import { useSelector } from 'react-redux'
import { Alert } from 'react-bootstrap'

const Notification = () => {
  const info = useSelector(state => state.notification)
  if (!info || info.message === null || info.message === undefined) {
    return null
  }

  const variant = info.mode === 'success' ? 'success' : info.mode === 'error' ? 'danger' : 'info'

  return (
    <Alert variant={variant} className="mt-3">
      {info.message}
    </Alert>
  )
}

export default Notification
