import { FirstAid , ShoppingCart, User } from '@phosphor-icons/react'

function Navbar() {
  return (
    <div className='w-full bg-indigo-950 text-white flex justify-center py-4'>
      <div className="container flex justify-between text-lg px-4">
        
        <div className='flex items-center gap-2 text-2xl font-bold uppercase'>
          <FirstAid size={32} weight='bold' />
          Farmácia Gen
        </div>

        <div className='flex gap-4 items-center'>
          <div className='hover:underline cursor-pointer'>Produtos</div>
          <div className='hover:underline cursor-pointer'>Categorias</div>
          <div className='hover:underline cursor-pointer'>Cadastrar Categoria</div>
          
          <div className='flex gap-2 ml-4'>
            <User size={32} weight='bold' className='cursor-pointer hover:text-blue-400' />
            <ShoppingCart size={32} weight='bold' className='cursor-pointer hover:text-blue-400' />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Navbar