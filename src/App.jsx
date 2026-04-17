import { useState } from 'react'

function App() {
  const [items, setItems] = useState([
    { id: 1, name: 'Laptop', stock: 1, price: 10 },
    { id: 2, name: 'Mouse', stock: 2, price: 5 },
  ])
  const [name, setName] = useState('')
  const [stock, setStock] = useState('')

  const addItem = (e) => {
    e.preventDefault()
    if (!name | !stock) return
    const newItem = {
      id: Date.now(),
      name,
      stock: parseInt(stock),
      price: 0
    }
    setItems([...items, newItem])
    setName("")
    setStock("")
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className='bg-sky-300 text-black p-7 rounded-lg shadow-md '>
        Inventory
      </h1>
      
     <form onSubmit={addItem} className="bg-white p-6 rounded-lg shadow-md mb-8 flex gap-4">

        <input 
          type="text" 
          placeholder="Nama Barang"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full"
        />
        
      <input 
          type="number" 
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="border p-2 rounded w-24"
        />

        <button type="submit" className="bg-sky-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Tambah
        </button>
      </form>

     <div className="bg-sky-100 rounded-lg shadow-md overflow-x-auto">
      <table>

        <tbody>
            {items.map(item => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="p-9">{item.name}</td>
                <td className="p-6">{item.stock}</td>
              </tr>
            ))}
          </tbody>
          
        </table>

      </div>
    </div>
  )
}

export default App
