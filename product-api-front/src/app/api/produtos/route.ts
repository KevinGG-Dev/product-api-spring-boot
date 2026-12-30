import { backendApi } from "@/lib/api";
import { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server";

export type ProdutoResponseType = {
    id?: string;
    nome?: string;
    descricao?: string;
    preco?: number;
    errorMessage?: string;
}

export async function GET(request: NextRequest) {

    try {

        const result = await backendApi.get("/produtos");

        return NextResponse.json(result.data, { status: 200 });

    } catch (e) {

        if (e instanceof AxiosError) {

            const status = e.response?.status ?? 500;

            const errorData = e.response?.data;

            return NextResponse.json(
                {
                    error: errorData?.errorMessage ?? e.message
                },
                { status }
            );
        }

        return NextResponse.json(
            { error: "Não foi possível buscar os produtos" },
            { status: 500 }
        );
    }


}

export async function POST(request: NextRequest) {

    try {

        // Recupera os dados enviados pelo React
        const requestData = await request.json();

        // Encaminha os dados para o Spring Boot
        const result = await backendApi.post("/produtos", requestData);

        return NextResponse.json(result.data, { status: 201 });

    } catch (e) {

        if (e instanceof AxiosError) {

            const status = e.response?.status ?? 500;

            const errorData = e.response?.data as {
                errorMessage?: string
            };

            return NextResponse.json(
                {
                    error: errorData?.errorMessage ?? e.message
                },
                { status }
            );
        }

        return NextResponse.json(
            { error: "Não foi possível cadastrar o produto" },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest) {

    try {

        // Recupera os dados enviados pelo React
        const requestData = await request.json();

        // Encaminha os dados para o Spring Boot
        const result = await backendApi.delete('/produtos/${id}', requestData);

        return NextResponse.json(result.data, { status: 201 });

    } catch (e) {

        if (e instanceof AxiosError) {

            const status = e.response?.status ?? 500;

            const errorData = e.response?.data as {
                errorMessage?: string
            };

            return NextResponse.json(
                {
                    error: errorData?.errorMessage ?? e.message
                },
                { status }
            );
        }

        return NextResponse.json(
            { error: "Não foi possível cadastrar o produto" },
            { status: 500 }
        );
    }
}