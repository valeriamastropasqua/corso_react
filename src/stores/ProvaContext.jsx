import {useState } from 'react'

export function ProvaProvider({ children }) {
  const [count, setCount] = useState(0);

  return (
    <ProvaContext.Provider value ={{ count, setCount}}>
      {children}
    </ProvaContext.Provider>
  )
}