import { useState, useEffect } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Form, Button, Card, Alert, Spinner } from 'react-bootstrap'
import { useForm } from 'react-hook-form'
import { localStorageApi, rickAndMortyApi } from '../api/rickAndMortyApi'
import { useAlert } from '../hooks/useAlert'

const CreateEditCharacter = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const { showSuccess, showError } = useAlert()
  const isFromApi = searchParams.get('from_api') === 'true'
  const isEditing = Boolean(id)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm()

  useEffect(() => {
    if (isEditing) {
      loadCharacterData()
    }
  }, [id, isEditing, isFromApi])

  const loadCharacterData = async () => {
    setLoading(true)
    try {
      let character = null

      if (isFromApi) {
        const response = await rickAndMortyApi.getCharacter(id)
        character = response.data
      } else {
        character = localStorageApi.getLocalCharacter(parseInt(id))
      }

      if (character) {
        setValue('name', character.name)
        setValue('species', character.species)
        setValue('status', character.status)
        setValue('gender', character.gender)
        setValue('origin', character.origin?.name || character.origin || '')
        setValue('location', character.location?.name || character.location || '')
        setValue('type', character.type || '')
        setValue('image', character.image || '')
      } else {
        showError('Personaje no encontrado')
      }
    } catch (error) {
      console.error('Error loading character:', error)
      showError('Error al cargar el personaje')
    }
    setLoading(false)
  }

  const onSubmit = async (data) => {
    setSaving(true)

    try {
      const characterData = {
        name: data.name,
        species: data.species,
        status: data.status,
        gender: data.gender,
        origin: data.origin,
        location: data.location,
        type: data.type,
        image: data.image || 'https://via.placeholder.com/300x300?text=Sin+Imagen',
        created: new Date().toISOString()
      }

      if (isEditing && isFromApi) {
        await new Promise(resolve => setTimeout(resolve, 2000))
        showSuccess('Personaje editado exitosamente (simulado)')
      } else if (isEditing) {
        localStorageApi.updateLocalCharacter(parseInt(id), characterData)
        showSuccess('Personaje personalizado actualizado exitosamente')
      } else {
        localStorageApi.saveLocalCharacter(characterData)
        showSuccess('Personaje creado exitosamente')
      }

      setTimeout(() => {
        navigate('/')
      }, 1000)

    } catch (error) {
      console.error('Error saving character:', error)
      showError('Error al guardar el personaje')
    }

    setSaving(false)
  }

  if (loading) {
    return (
      <div className="loading-spinner">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Cargando personaje...</span>
        </Spinner>
        <p className="mt-3">Cargando datos del personaje...</p>
      </div>
    )
  }

  if (saving) {
    return (
      <div className="loading-spinner">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Guardando...</span>
        </Spinner>
        <p className="mt-3">
          {isEditing && isFromApi ? 'Editando personaje (simulado)...' : 'Guardando personaje...'}
        </p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="mb-4">
        {isEditing ?
          (isFromApi ? 'Editar Personaje (Simulado)' : 'Editar Personaje') :
          'Crear Nuevo Personaje'
        }
      </h1>

      {isEditing && isFromApi && (
        <Alert variant="info" className="mb-4">
          <strong>Modo Simulado:</strong> Los cambios no se guardarán realmente en la API de Rick and Morty.
        </Alert>
      )}

      <Card>
        <Card.Body>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre *</Form.Label>
              <Form.Control
                type="text"
                {...register('name', {
                  required: 'El nombre es obligatorio',
                  minLength: {
                    value: 2,
                    message: 'El nombre debe tener al menos 2 caracteres'
                  }
                })}
                isInvalid={!!errors.name}
              />
              <Form.Control.Feedback type="invalid">
                {errors.name?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Especie *</Form.Label>
              <Form.Control
                type="text"
                {...register('species', {
                  required: 'La especie es obligatoria'
                })}
                isInvalid={!!errors.species}
              />
              <Form.Control.Feedback type="invalid">
                {errors.species?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Estado *</Form.Label>
              <Form.Select
                {...register('status', {
                  required: 'El estado es obligatorio'
                })}
                isInvalid={!!errors.status}
              >
                <option value="">Seleccionar estado</option>
                <option value="Alive">Vivo</option>
                <option value="Dead">Muerto</option>
                <option value="unknown">Desconocido</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {errors.status?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Género *</Form.Label>
              <Form.Select
                {...register('gender', {
                  required: 'El género es obligatorio'
                })}
                isInvalid={!!errors.gender}
              >
                <option value="">Seleccionar género</option>
                <option value="Male">Masculino</option>
                <option value="Female">Femenino</option>
                <option value="Genderless">Sin género</option>
                <option value="unknown">Desconocido</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {errors.gender?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Origen</Form.Label>
              <Form.Control
                type="text"
                {...register('origin')}
                placeholder="Planeta o dimensión de origen"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Ubicación Actual</Form.Label>
              <Form.Control
                type="text"
                {...register('location')}
                placeholder="Ubicación actual del personaje"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Tipo</Form.Label>
              <Form.Control
                type="text"
                {...register('type')}
                placeholder="Subtipo o variante"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>URL de Imagen</Form.Label>
              <Form.Control
                type="url"
                {...register('image', {
                  pattern: {
                    value: /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i,
                    message: 'Debe ser una URL válida de imagen'
                  }
                })}
                placeholder="https://example.com/imagen.jpg"
                isInvalid={!!errors.image}
              />
              <Form.Control.Feedback type="invalid">
                {errors.image?.message}
              </Form.Control.Feedback>
              <Form.Text className="text-muted">
                Formatos permitidos: JPG, PNG, GIF, WebP
              </Form.Text>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button variant="primary" type="submit">
                {isEditing ? 'Actualizar' : 'Crear'} Personaje
              </Button>
              <Button variant="secondary" onClick={() => navigate('/')}>
                Cancelar
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  )
}

export default CreateEditCharacter