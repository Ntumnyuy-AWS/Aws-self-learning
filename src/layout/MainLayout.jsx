import Header from '../components/Header'
import { Container } from '../styles'

export default function MainLayout({ children }) {
  return (
    <Container>
      <Header />
      {children}
    </Container>
  )
}
