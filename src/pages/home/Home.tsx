import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <div className="bg-indigo-950 flex justify-center">
        <div className='container grid grid-cols-2 text-white'>
          <div className="flex flex-col gap-4 items-center justify-center py-8">
            <h2 className='text-5xl font-bold'>Seja bem vindo!</h2>
            <p className='text-xl'>Aqui o foco é sua saúde e bem-estar</p>

            <div className="flex justify-around gap-4">
              <Link to='/produtos'>
                  <button className='rounded bg-white text-indigo-950 py-2 px-4 font-bold hover:bg-gray-200 transition-all'>
                      Ver produtos
                  </button>
              </Link>
            </div>
          </div>

            <div className="flex justify-center items-center py-4">
                <img src="https://ik.imagekit.io/yytwlza66/personagem%20farmacinha.png" 
                    alt="Imagem Home" 
                    className='w-1/2 max-h-[400px] object-contain'
                />
            </div>
        </div>
    </div>
    </>
  );
}

export default Home;