import { useAlertContext } from '../contexts/AlertContext'

export const useAlert = () => {
  const { addAlert, removeAlert, clearAllAlerts } = useAlertContext()

  const showSuccess = (message, duration = 4000) => {
    return addAlert(message, 'success', duration)
  }

  const showError = (message, duration = 5000) => {
    return addAlert(message, 'danger', duration)
  }

  const showInfo = (message, duration = 4000) => {
    return addAlert(message, 'info', duration)
  }

  const showWarning = (message, duration = 4000) => {
    return addAlert(message, 'warning', duration)
  }

  return {
    addAlert,
    removeAlert,
    clearAllAlerts,
    showSuccess,
    showError,
    showInfo,
    showWarning
  }
}