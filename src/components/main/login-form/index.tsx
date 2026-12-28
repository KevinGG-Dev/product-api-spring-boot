'use client'
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { frontendApi } from "@/lib/api";
import { BadgeDollarSign, Package } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const loginFormSchema = z.object({
    email: z.string().email({ message: "E-mail inválido" }),
    password: z.string().min(1, { message: "Senha inválida" })
});

type LoginFormType = z.infer<typeof loginFormSchema>;

export function LoginForm() {

    const
        {
            register,
            setError,
            reset,
            watch,
            handleSubmit
        } = useForm<LoginFormType>({
            resolver: zodResolver(loginFormSchema),
            defaultValues: {
                email: "",
                password: ""
            }
        });

    async function handleLoginSubmit(dataForm: LoginFormType){
        const requestData = JSON.stringify({
            email: dataForm.email,
            password: dataForm.password
        });

        const result = await frontendApi.post("/auth/login", requestData);
        console.table(requestData);

        console.table(result.data)

        reset();
    }

    const valorEmail = watch("email");  

    return (
        <div className="flex items-center pb-20 h-screen">

            <div className="flex flex-col items-center space-y-3 my-0 mx-auto container p-8 max-w-md rounded-xl bg-gray-50 shadow-xl " >

                <span className="flex items-center gap-4">
                    <Package size={45} />
                    <h1 className="flex uppercase text-slate-600 font-bold text-xl">Gerenciamento de Produtos</h1>
                </span>

                <form className="flex flex-col gap-1" onSubmit={handleSubmit(handleLoginSubmit)}>

                    <Input {...register("email")} type="email" placeholder="Digite o seu email" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <Input {...register("password")} type="password" placeholder="Digite sua senha" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <Button type="submit" variant={"outline"} > Enviar </Button>

                </form>

                <span>{valorEmail}</span>

            </div>

        </div>
    )

}