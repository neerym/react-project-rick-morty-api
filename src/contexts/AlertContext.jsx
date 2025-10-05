import { createContext, useContext, useState, useCallback } from 'react'

const AlertContext = createContext()

export const AlertProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([])

  const addAlert = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random()
    const newAlert = {
      id,
      message,
      type,
      duration
    }

    setAlerts(prev => [...prev, newAlert])

    if (duration > 0) {
      setTimeout(() => {
        removeAlert(id)
      }, duration)
    }

    return id
  }, [])

  const removeAlert = useCallback((id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }, [])

  const clearAllAlerts = useCallback(() => {
    setAlerts([])
  }, [])

  const value = {
    alerts,
    addAlert,
    removeAlert,
    clearAllAlerts
  }

  return (
    <AlertContext.Provider value={value}>
      {children}
    </AlertContext.Provider>
  )
}

export const useAlertContext = () => {
  const context = useContext(AlertContext)
  if (!context) {
    throw new Error('useAlertContext must be used within an AlertProvider')
  }
  return context
}