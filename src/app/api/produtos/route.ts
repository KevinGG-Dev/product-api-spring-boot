import { backendApi } from "@/lib/api";
import { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server";
import { BackEndLoginErrorResponseType } from "../auth/login/route";

export type ProdutoResponseType = {
    id?: string;
    nome?: string;
    descricao?: string;
    preco?: number;
    errorMessage?: string;
}

export async function GET(request: NextRequest) {

    var response: ProdutoResponseType;

    try {

        const result = await backendApi.get("/produtos");

        return NextResponse.json(result.data, { status: 200 });

    } catch (e) {

        if (e instanceof AxiosError) {

            const status = e.response?.status ?? 500;

            const errorData = e.response?.data as BackEndLoginErrorResponseType;

            return NextResponse.json(
                {
                    error: errorData?.errorMessage ?? e.message
                },
                { status }
            );
        }

        return NextResponse.json (
            { error: "Não foi possível achar os produtos" },
            { status: 500 }
        )
    }

}