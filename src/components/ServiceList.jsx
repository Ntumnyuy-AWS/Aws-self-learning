import { useState } from 'react'
import ServiceCard from './ServiceCard'
import servicesData from '../data/services'

export default function ServiceList() {
  const [services] = useState(servicesData)

  return (
    <>
      {services.map(service => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </>
  )
}
