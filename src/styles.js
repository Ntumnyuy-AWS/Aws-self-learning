import styled from 'styled-components'

export const Container = styled.div`
  padding: 20px;
  font-family: Arial, sans-serif;
`

export const HeaderWrapper = styled.header`
  margin-bottom: 20px;
`

export const Title = styled.h1`
  color: #2c3e50;
`

export const Card = styled.div`
  background: #f4f4f4;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 5px;
`

export const Status = styled.span`
  color: ${({ status }) => (status === 'healthy' ? 'green' : 'orange')};
  font-weight: bold;
`
