import { Card, Status } from '../styles'

export default function ServiceCard({ service }) {
  return (
    <Card>
      <h3>{service.name}</h3>
      <Status status={service.status}>
        {service.status.toUpperCase()}
      </Status>
    </Card>
  )
}
