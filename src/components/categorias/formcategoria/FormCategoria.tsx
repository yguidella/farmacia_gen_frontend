import { type ChangeEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type Categoria from '../../../models/Categoria';
import { buscar, atualizar, cadastrar } from '../../../services/Service';

function FormCategoria() {
  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

  let navigate = useNavigate();

  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    await buscar(`/categorias/${id}`, setCategoria);
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function retornar() {
    navigate("/categorias");
  }

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    });
  }

  async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();

    if (id !== undefined) {
      try {
        await atualizar(`/categorias`, categoria, setCategoria);
        alert('Categoria atualizada com sucesso');
        retornar();
      } catch (error: any) {
        alert('Erro ao atualizar a Categoria');
      }
    } else {
      try {
        await cadastrar(`/categorias`, categoria, setCategoria);
        alert('Categoria cadastrada com sucesso');
        retornar();
      } catch (error: any) {
        alert('Erro ao cadastrar a Categoria');
      }
    }
  }

  return (
    <div className="container flex flex-col mx-auto items-center justify-center">
      <h1 className="text-4xl text-center my-8 text-indigo-950 font-bold">
        {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
      </h1>

      <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>
        <div className="flex flex-col gap-2">
          <label htmlFor="tipo" className='font-semibold'>Tipo da Categoria</label>
          <input
            type="text"
            placeholder="Ex: Medicamentos, Higiene..."
            name='tipo'
            className="border-2 border-slate-700 rounded p-2 focus:border-indigo-950 outline-none"
            value={categoria.tipo || ''}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange(e)}
            required
          />
        </div>
        <button
          className="rounded text-slate-100 bg-indigo-950 hover:bg-indigo-800 w-1/2 py-2 mx-auto block font-bold transition-all"
          type="submit"
        >
          {id === undefined ? 'Cadastrar' : 'Editar'}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;