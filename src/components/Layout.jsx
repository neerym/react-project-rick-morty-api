import { Container } from 'react-bootstrap'
import Navbar from './Navbar'
import Footer from './Footer'

const Layout = ({ children }) => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="main-content flex-grow-1">
        <Container className="py-4">
          {children}
        </Container>
      </main>
      <Footer />
    </div>
  )
}

export default Layout