import { Container, Row, Col } from 'react-bootstrap'

const Footer = () => {
  return (
    <footer className="footer mt-auto">
      <Container>
        <Row>
          <Col className="text-center">
            <p className="mb-0">
              © 2024 Rick & Morty App - Creado con React y Vite
            </p>
            <small className="text-muted">
              Datos obtenidos de The Rick and Morty API
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer