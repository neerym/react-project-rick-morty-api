import { useState, useEffect } from 'react'
import { Row, Col, Card, Button, Form, Spinner, Badge, InputGroup } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { rickAndMortyApi, localStorageApi } from '../api/rickAndMortyApi'
import { useDebounce } from '../hooks/useDebounce'

const Home = () => {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const debouncedSearchTerm = useDebounce(inputValue, 500)

  useEffect(() => {
    fetchCharacters()
  }, [currentPage, debouncedSearchTerm])

  useEffect(() => {
    if (inputValue !== debouncedSearchTerm) {
      setSearching(true)
    }
  }, [inputValue])

  useEffect(() => {
    setSearching(false)
  }, [debouncedSearchTerm])

  const fetchCharacters = async () => {
    setLoading(true)
    try {
      const apiResponse = await rickAndMortyApi.getCharacters(currentPage, debouncedSearchTerm)
      const localCharacters = localStorageApi.getLocalCharacters()

      let filteredLocalCharacters = localCharacters
      if (debouncedSearchTerm) {
        filteredLocalCharacters = localCharacters.filter(char =>
          char.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
        )
      }

      const allCharacters = [...apiResponse.data.results, ...filteredLocalCharacters]
      setCharacters(allCharacters)
      setTotalPages(apiResponse.data.info.pages)
    } catch (error) {
      console.error('Error fetching characters:', error)
      const localCharacters = localStorageApi.getLocalCharacters()
      setCharacters(localCharacters)
    }
    setLoading(false)
  }

  const handleSearch = (e) => {
    setInputValue(e.target.value)
    setCurrentPage(1)
  }

  const clearSearch = () => {
    setInputValue('')
    setCurrentPage(1)
  }

  const handleDelete = (id, isCustom) => {
    if (isCustom) {
      localStorageApi.deleteLocalCharacter(id)
      fetchCharacters()
    }
  }

  const getStatusBadge = (status) => {
    const variant = status === 'Alive' ? 'success' : status === 'Dead' ? 'danger' : 'secondary'
    return <Badge bg={variant} className="status-badge">{status}</Badge>
  }

  if (loading) {
    return (
      <div className="loading-spinner">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </Spinner>
      </div>
    )
  }

  return (
    <div>
      <h1 className="mb-4">Personajes de Rick y Morty</h1>

      <Form.Group className="mb-4">
        <InputGroup>
          <Form.Control
            type="text"
            placeholder="Buscar personajes..."
            value={inputValue}
            onChange={handleSearch}
          />
          {inputValue && (
            <Button
              variant="outline-secondary"
              onClick={clearSearch}
              title="Limpiar búsqueda"
            >
              ✕
            </Button>
          )}
          {searching && (
            <InputGroup.Text>
              <Spinner size="sm" animation="border" />
            </InputGroup.Text>
          )}
        </InputGroup>
        {searching && (
          <Form.Text className="text-muted">
            Buscando...
          </Form.Text>
        )}
      </Form.Group>

      <Row>
        {characters.map((character) => (
          <Col key={`${character.id}-${character.isCustom ? 'custom' : 'api'}`} md={6} lg={4} className="mb-4">
            <Card className="character-card h-100">
              <Card.Img
                variant="top"
                src={character.image || 'https://via.placeholder.com/300x300?text=Sin+Imagen'}
                alt={character.name}
                className="character-image"
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{character.name}</Card.Title>
                <Card.Text>
                  <strong>Especie:</strong> {character.species}<br />
                  <strong>Estado:</strong> {getStatusBadge(character.status)}<br />
                  <strong>Origen:</strong> {character.origin?.name || character.origin || 'Desconocido'}
                </Card.Text>
                <div className="mt-auto">
                  <Link to={`/personaje/${character.id}${character.isCustom ? '?custom=true' : ''}`}>
                    <Button variant="primary" className="me-2">Ver Detalle</Button>
                  </Link>
                  {character.isCustom && (
                    <>
                      <Link to={`/editar/${character.id}`}>
                        <Button variant="warning" className="me-2">Editar</Button>
                      </Link>
                      <Button
                        variant="danger"
                        onClick={() => handleDelete(character.id, character.isCustom)}
                      >
                        Eliminar
                      </Button>
                    </>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {!debouncedSearchTerm && (
        <div className="d-flex justify-content-center mt-4">
          <Button
            variant="outline-primary"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="me-2"
          >
            Anterior
          </Button>
          <span className="align-self-center mx-3">
            Página {currentPage} de {totalPages}
          </span>
          <Button
            variant="outline-primary"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Siguiente
          </Button>
        </div>
      )}
    </div>
  )
}

export default Home