import { backendApi } from "@/lib/api";
import { AxiosError } from "axios";
import { NextRequest } from "next/server";

export type LoginResponseType = {
    token?: string;
    error?: string;
};


export type BackEndLoginErrorResponseType = {
    timestamp: string;
    status: number;
    error: string;
    path: string;
};

export async function POST(request: NextRequest){

    const { email, password } = await request.json();

    const data = JSON.stringify({ email, password })

    var response: LoginResponseType;

    try {

        const result = await backendApi.post("/auth/login", data);
        const dados = result.data;
        response = dados;

    } catch (e) {

        const axiosError = e as AxiosError;

        const {status, error} = axiosError.response?.data as BackEndLoginErrorResponseType;

        if(status) {
            response = {error};
        } else {
            response = {error: axiosError.message};
        }
    }

    return {response};

    return new Response(JSON.stringify(response));
}