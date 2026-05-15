import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type Categoria from '../../../models/Categoria';
import { buscar, deletar } from '../../../services/Service';
import { ToastAlerta } from '../../../utils/ToastAlerta';

function DeletarCategoria() {
  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

  let navigate = useNavigate();

  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria);
    } catch (error: any) {
      ToastAlerta('Erro ao buscar categoria', 'erro');
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function retornar() {
    navigate("/categorias");
  }

  async function deletarCategoria() {
    try {
      await deletar(`/categorias/${id}`);
      ToastAlerta('Categoria apagada com sucesso', 'sucesso');
    } catch (error) {
      ToastAlerta('Erro ao apagar a Categoria', 'erro');
    }

    retornar();
  }

  return (
    <div className='container w-1/3 mx-auto'>
      <h1 className='text-4xl text-center my-4 font-bold text-indigo-950'>Deletar categoria</h1>

      <p className='text-center font-semibold mb-4'>Você tem certeza de que deseja apagar a categoria a seguir?</p>

      <div className='border flex flex-col rounded-2xl overflow-hidden justify-between'>
        <header className='py-2 px-6 bg-indigo-950 text-white font-bold text-2xl'>Categoria</header>
        <p className='p-8 text-3xl bg-slate-200 h-full text-black'>{categoria.tipo}</p>
        <div className="flex">
          <button className='text-slate-100 bg-red-500 hover:bg-red-700 w-full py-2 font-bold' onClick={retornar}>
            Não
          </button>
          <button className='w-full text-slate-100 bg-indigo-400 hover:bg-indigo-800 flex items-center justify-center font-bold' onClick={deletarCategoria}>
            Sim
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeletarCategoria;