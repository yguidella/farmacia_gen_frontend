import { FacebookLogo, InstagramLogo } from '@phosphor-icons/react'

function Footer() {
  return (
    <div className="flex justify-center bg-indigo-950 text-white">
      <div className="container flex flex-col items-center py-4">
        <p className='text-xl font-bold'>Farmácia Gen | Copyright: 2026</p>
        <p className='text-lg'>Acesse nossas redes sociais</p>
        <div className='flex gap-2'>
          <InstagramLogo size={48} weight='bold' className='hover:text-pink-400 cursor-pointer' />
          <FacebookLogo size={48} weight='bold' className='hover:text-blue-600 cursor-pointer' />
        </div>
      </div>
    </div>
  )
}

export default Footer