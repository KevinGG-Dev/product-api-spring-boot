import { backendApi } from "@/lib/api";
import { AxiosError } from "axios";
import { NextRequest } from "next/server";
import { BackEndLoginErrorResponseType } from "../auth/login/route";

export type ProdutoResponseType = {
    id?: string;
    nome?: string;
    descricao?: string;
    preco?: number;
    error?: string;
}

export async function GET(request: NextRequest){

    var response: ProdutoResponseType;

    try {

        const result = await backendApi.get("/produtos");
        response = result.data;

    } catch (e) {

        const axiosError = e as AxiosError;

        const {status, error} = axiosError.response?.data as BackEndLoginErrorResponseType;

        if(status) {
            response = {error};
        } else {
            response = {error: axiosError.message};
        }
    }

    return new Response(JSON.stringify(response));
}