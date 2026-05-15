import { FirstAid, ShoppingCart, User } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <div className='w-full bg-indigo-950 text-white flex justify-center py-4'>
      <div className="container flex justify-between text-lg px-4">
        
        <Link to='/home' className='flex items-center gap-2 text-2xl font-bold uppercase'>
          <FirstAid size={32} weight='bold' />
          Farmácia Gen
        </Link>

        <div className='flex gap-4 items-center'>
          <Link to='/produtos' className='hover:underline'>Produtos</Link>
          <Link to='/categorias' className='hover:underline'>Categorias</Link>
          <Link to='/cadastrarcategoria' className='hover:underline'>Cadastrar Categoria</Link>
          
          <div className='flex gap-2 ml-4 text-white'>
            <Link to='/login'>
                <User size={32} weight='bold' className='cursor-pointer hover:text-blue-400' />
            </Link>
            <Link to='/carrinho'>
                <ShoppingCart size={32} weight='bold' className='cursor-pointer hover:text-blue-400' />
            </Link>
        </div>
        </div>

      </div>
    </div>
  )
}

export default Navbar