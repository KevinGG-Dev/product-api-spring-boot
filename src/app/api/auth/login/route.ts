
import { backendApi } from "@/lib/api";
import { AxiosError } from "axios";
import { NextRequest } from "next/server";

export type LoginResponseType = {
    token?: string;
    errorMessage?: string;
};

export type BackEndLoginErrorResponseType = {
    errorMessage?: string;
};

export async function POST(request: NextRequest) {

    var response: LoginResponseType;

     const dados= await request.json();

     const data = JSON.stringify(dados);

    try {

        const result = await backendApi.post("/auth/login", data);

        response = result.data;


    } catch (e) {

        const axiosError = e as AxiosError;
        const {errorMessage} = axiosError.response?.data as BackEndLoginErrorResponseType;

        if(errorMessage){
            response = {errorMessage};
        } else {
            response = {errorMessage: axiosError.message}
        }


    }

    return new Response(JSON.stringify(response));

}
