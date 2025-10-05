import { Toast, ToastContainer } from 'react-bootstrap'
import { useAlertContext } from '../contexts/AlertContext'

const GlobalAlert = () => {
  const { alerts, removeAlert } = useAlertContext()

  const getToastVariant = (type) => {
    switch (type) {
      case 'success':
        return 'Success'
      case 'danger':
      case 'error':
        return 'Danger'
      case 'warning':
        return 'Warning'
      case 'info':
      default:
        return 'Info'
    }
  }

  const getToastBg = (type) => {
    switch (type) {
      case 'success':
        return 'success'
      case 'danger':
      case 'error':
        return 'danger'
      case 'warning':
        return 'warning'
      case 'info':
      default:
        return 'info'
    }
  }

  return (
    <ToastContainer
      position="top-end"
      className="p-3"
      style={{ zIndex: 9999, position: 'fixed' }}
    >
      {alerts.map((alert) => (
        <Toast
          key={alert.id}
          onClose={() => removeAlert(alert.id)}
          show={true}
          bg={getToastBg(alert.type)}
          autohide={alert.duration > 0}
          delay={alert.duration}
        >
          <Toast.Header>
            <strong className="me-auto">{getToastVariant(alert.type)}</strong>
          </Toast.Header>
          <Toast.Body className={alert.type === 'success' || alert.type === 'danger' || alert.type === 'warning' ? 'text-white' : ''}>
            {alert.message}
          </Toast.Body>
        </Toast>
      ))}
    </ToastContainer>
  )
}

export default GlobalAlert