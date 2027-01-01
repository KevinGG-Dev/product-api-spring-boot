"use client"

import BtnCadastroProduto from "@/components/produtos/btn-cadastro-produto";
import { Button } from "@/components/ui/button";
import { frontendApi } from "@/lib/api";
import {Loader2, Plus, Trash2} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Produto = {
  id: string;
  nome: string;
  descricao: string;
  preco: number
};

export default function ProdutosPage() {

  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  async function buscarProdutos() {

    setLoading(true);

    try {

      const response = await frontendApi.get("/produtos");

      const result = response.data as Produto[];

      if (result.length > 0) {

        setProdutos(result);

      } else {

        setError("Não foi localizado nenhum produto.");
        setProdutos([])

      }

    } catch (error) {

      console.log(error);

    }

    finally {

      setLoading(false);

    }

  }

  useEffect(() => {
    buscarProdutos();
  }, [])

  const router = useRouter();
  return (

    <>

      {loading ? <div className="w-screen h-screen flex items-center justify-center gap-2">
       <span>Carregando produtos..</span> <Loader2 className="animate-spin size-4" />
      </div> : ""}

      {!loading && 
      <div className="flex flex-col gap-2 p-4">

        <div className="flex my-0 mx-auto space-y-3 border-1 shadow-sm shadow-emerald-300 rounded-2xl max-w-130 justify-center items-center">
          <main>
            <h1 className="flex my-0 mx-auto font-bold justify-center text-2xl p-4">Página dos produtos</h1>
          </main>
        </div>

        <div className="flex justify-between">

          {!loading && <span >Qtd de produtos encontrados: {produtos.length} </span>}

          <BtnCadastroProduto onUpdate={buscarProdutos}/>

        </div>

        <div className="">

          <div className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1   gap-3">
            {produtos.map((produto) => (
                <div
                    key={produto.id}
                    onClick={() => router.push(`/produtos/${produto.id}`)}
                    className="shadow-sm hover:scale-102 cursor-pointer ease-in-out transition-all flex flex-col border-1 rounded-2xl py-10 px-15 justify-center"
                >
                  <h1>{produto.nome}</h1>
                  <span>{produto.descricao}</span>
                  <span>{produto.preco}</span>

                  <Button
                      variant="destructive"
                      onClick={(event) => {
                        event.stopPropagation();
                        console.log("ID do produto:", produto.id);
                      }}
                  >
                    <Trash2 className="size-4" />
                    Excluir
                  </Button>
                </div>
            ))}
          </div>

        </div>


      </div>
      }

    </>

  )

}