import { backendApi } from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";


interface props {
    onUpdate?: () => void;
}

const cadastroFormSchema = z.object({
    nome: z.string().min(3, { message: "Digite no mínimo 1 caracter" }),
    descricao: z.string().min(5, { message: "Senha inválida" }),
    preco: z.number().nonnegative({ message: "O valor não pode ser negativo" })
});

type cadastroFormType = z.infer<typeof cadastroFormSchema>;


export default function BtnCadastroProduto({ onUpdate }: props) {

    const [aberto, setAberto] = useState(false);
    const [errorHttp, setErrorHttp] = useState<string>("");


    const
        {
            register,
            setError,
            reset,
            watch,
            handleSubmit
        } = useForm<cadastroFormType>({
            resolver: zodResolver(cadastroFormSchema),
            defaultValues: {
                nome: "",
                descricao: "",
                preco: 0
            }
        });

    async function handleCadastroSubmit(dataForm: cadastroFormType) {

        setErrorHttp("");

        const requestData = {
            nome: dataForm.nome,
            descricao: dataForm.descricao,
            preco: dataForm.preco
        };

        try {

            const result = await fetch("/api/produtos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(requestData)
            });

            const data = await result.json();

            if (!result.ok) {
                throw new Error(data.error || "Erro ao cadastrar produto");
            }

            if (data.id) {
                reset();
                setAberto(false);

                if (onUpdate) {
                    onUpdate();
                }
            }

        } catch (error) {

            setErrorHttp(
                error instanceof Error
                    ? error.message
                    : "Não foi possível cadastrar o produto."
            );

        }
    }


    return (
        <div >

            <Dialog open={aberto} onOpenChange={setAberto}>

                <Button className="cursor-pointer" variant="outline" onClick={() => setAberto(true)}>
                    <Plus/>
                    Cadastrar produto
                </Button>

                <DialogContent className="sm:max-w-sm">

                    <form className="flex flex-col gap-3"
                        onSubmit={handleSubmit(handleCadastroSubmit)}>

                        <DialogHeader>

                            <DialogTitle>Cadastrar produto</DialogTitle>

                            <DialogDescription>
                                Preencha os campos abaixo para cadastrar um novo produto.
                            </DialogDescription>

                        </DialogHeader>

                        <label>Nome do Produto</label>
                        <Input {...register("nome")}
                            type="text"
                            placeholder="Digite o nome do produto"
                            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

                        <label>Descricao do produto</label>
                        <Input {...register("descricao")}
                            type="textarea"
                            placeholder="Digite a descrição do produto"
                            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

                        <label>Preco do produto</label>
                        <Input {...register("preco", { valueAsNumber: true })}
                            type="number"
                            placeholder="Digite o preço do produto"
                            className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

                        {errorHttp && (
                            <span className="text-red-500 text-sm">
                                {errorHttp}
                            </span>
                        )}

                        <DialogFooter>

                            <DialogClose render={<Button variant="outline" >Cancelar</Button>} />

                            <Button type="submit" variant={"outline"} > Cadastrar produto </Button>

                        </DialogFooter>

                    </form>


                </DialogContent>

            </Dialog>

        </div>
    )
}
