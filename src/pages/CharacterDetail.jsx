import { useState, useEffect } from 'react'
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom'
import { Row, Col, Card, Button, Spinner, Badge, Modal } from 'react-bootstrap'
import { rickAndMortyApi, localStorageApi } from '../api/rickAndMortyApi'
import { useAlert } from '../hooks/useAlert'

const CharacterDetail = () => {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { showSuccess } = useAlert()
  const isCustom = searchParams.get('custom') === 'true'
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchCharacter()
  }, [id, isCustom])

  const fetchCharacter = async () => {
    setLoading(true)
    setError(null)

    try {
      if (isCustom) {
        const localCharacter = localStorageApi.getLocalCharacter(parseInt(id))
        if (localCharacter) {
          setCharacter(localCharacter)
        } else {
          setError('Personaje personalizado no encontrado')
        }
      } else {
        const response = await rickAndMortyApi.getCharacter(id)
        setCharacter(response.data)
      }
    } catch (error) {
      console.error('Error fetching character:', error)
      setError('Error al cargar el personaje')
    }

    setLoading(false)
  }

  const getStatusBadge = (status) => {
    const variant = status === 'Alive' ? 'success' : status === 'Dead' ? 'danger' : 'secondary'
    return <Badge bg={variant} className="status-badge">{status}</Badge>
  }

  const handleDelete = async () => {
    setDeleting(true)
    setShowDeleteModal(false)

    if (isCustom) {
      localStorageApi.deleteLocalCharacter(parseInt(id))
      showSuccess('Personaje personalizado eliminado exitosamente')
    } else {
      await new Promise(resolve => setTimeout(resolve, 2000))
      showSuccess('Personaje eliminado exitosamente (simulado)')
    }

    setTimeout(() => {
      navigate('/')
    }, 1000)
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

  if (error) {
    return (
      <div className="text-center">
        <h2>Error</h2>
        <p>{error}</p>
        <Link to="/">
          <Button variant="primary">Volver al Inicio</Button>
        </Link>
      </div>
    )
  }

  if (!character) {
    return (
      <div className="text-center">
        <h2>Personaje no encontrado</h2>
        <Link to="/">
          <Button variant="primary">Volver al Inicio</Button>
        </Link>
      </div>
    )
  }

  if (deleting) {
    return (
      <div className="loading-spinner">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Eliminando personaje...</span>
        </Spinner>
        <p className="mt-3">Eliminando personaje...</p>
      </div>
    )
  }

  return (
    <div>
      <Row>
        <Col lg={4}>
          <Card>
            <Card.Img
              variant="top"
              src={character.image || 'https://via.placeholder.com/300x300?text=Sin+Imagen'}
              alt={character.name}
              className="character-detail-image"
            />
          </Card>
        </Col>
        <Col lg={8}>
          <Card>
            <Card.Body>
              <Card.Title as="h1">{character.name}</Card.Title>
              <hr />
              <Row>
                <Col md={6}>
                  <p><strong>Estado:</strong> {getStatusBadge(character.status)}</p>
                  <p><strong>Especie:</strong> {character.species}</p>
                  <p><strong>Tipo:</strong> {character.type || 'No especificado'}</p>
                  <p><strong>Género:</strong> {character.gender}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Origen:</strong> {character.origin?.name || character.origin || 'Desconocido'}</p>
                  <p><strong>Ubicación:</strong> {character.location?.name || character.location || 'Desconocida'}</p>
                  {character.created && (
                    <p><strong>Creado:</strong> {new Date(character.created).toLocaleDateString()}</p>
                  )}
                  {character.isCustom && (
                    <Badge bg="info" className="mt-2">Personaje Personalizado</Badge>
                  )}
                </Col>
              </Row>

              {character.episode && character.episode.length > 0 && (
                <div className="mt-3">
                  <h5>Episodios:</h5>
                  <p>Aparece en {character.episode.length} episodio(s)</p>
                </div>
              )}

              <div className="mt-4">
                <Link to="/">
                  <Button variant="secondary" className="me-2">Volver al Inicio</Button>
                </Link>
                <Link to={`/editar/${character.id}${!isCustom ? '?from_api=true' : ''}`}>
                  <Button variant="warning" className="me-2">
                    {isCustom ? 'Editar' : 'Editar (Simulado)'} Personaje
                  </Button>
                </Link>
                <Button
                  variant="danger"
                  onClick={() => setShowDeleteModal(true)}
                >
                  {isCustom ? 'Eliminar' : 'Eliminar (Simulado)'}
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar Eliminación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Estás seguro de que quieres eliminar a {character?.name}?
          {!isCustom && (
            <div className="mt-2">
              <small className="text-muted">
                Nota: Esta es una operación simulada. El personaje no se eliminará realmente de la API.
              </small>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default CharacterDetail