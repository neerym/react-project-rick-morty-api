import axios from 'axios'

const BASE_URL = 'https://rickandmortyapi.com/api'

const api = axios.create({
  baseURL: BASE_URL,
})

export const rickAndMortyApi = {
  getCharacters: (page = 1, name = '') => {
    const params = { page }
    if (name) params.name = name
    return api.get('/character', { params })
  },

  getCharacter: (id) => {
    return api.get(`/character/${id}`)
  },

  getAllCharacters: async () => {
    try {
      const response = await api.get('/character')
      return response
    } catch (error) {
      throw error
    }
  }
}

let localCharacters = []

export const localStorageApi = {
  getLocalCharacters: () => {
    const stored = localStorage.getItem('customCharacters')
    return stored ? JSON.parse(stored) : []
  },

  saveLocalCharacter: (character) => {
    const existingCharacters = localStorageApi.getLocalCharacters()
    const newId = Math.max(...existingCharacters.map(c => c.id), 0) + 1
    const newCharacter = { ...character, id: newId, isCustom: true }
    const updatedCharacters = [...existingCharacters, newCharacter]
    localStorage.setItem('customCharacters', JSON.stringify(updatedCharacters))
    return newCharacter
  },

  updateLocalCharacter: (id, character) => {
    const existingCharacters = localStorageApi.getLocalCharacters()
    const updatedCharacters = existingCharacters.map(c =>
      c.id === id ? { ...character, id, isCustom: true } : c
    )
    localStorage.setItem('customCharacters', JSON.stringify(updatedCharacters))
    return { ...character, id, isCustom: true }
  },

  deleteLocalCharacter: (id) => {
    const existingCharacters = localStorageApi.getLocalCharacters()
    const updatedCharacters = existingCharacters.filter(c => c.id !== id)
    localStorage.setItem('customCharacters', JSON.stringify(updatedCharacters))
    return true
  },

  getLocalCharacter: (id) => {
    const characters = localStorageApi.getLocalCharacters()
    return characters.find(c => c.id === parseInt(id))
  }
}