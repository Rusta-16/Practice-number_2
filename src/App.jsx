import { useState } from 'react'
import './App.css'
import ButtonAdd from './component/ui/ButtonAdd'
import ProductList from './component/ProductList'

export default function App() {

  const [data, setData] = useState([
    { id: Math.random() + Date.now(), name: 'Самокат', price: 700 },
    { id: Math.random() + Date.now(), name: 'Велосипед', price: 1000 },
    { id: Math.random() + Date.now(), name: 'Ролики', price: 1300 },
    { id: Math.random() + Date.now(), name: 'Сноуборд', price: 19000 }
  ])
  return (
    <div>
      
      <ButtonAdd data={data} setData={setData} />
      <ProductList data={data} setData={setData} />
    </div>
  )
}