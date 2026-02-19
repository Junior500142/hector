export type MessageDTO = {
    id: string;
    sessionId: string;
    sender: 'user' | 'bot';
    type: 'text' | 'audio';
    content: string;
    created_at: string;
} //Aqui defino como os dados vão chegar da API para se comunicarem com o back end

export type ApiSucess<T> = {
    sucess: true;
    data: T;
}

export type ApiError = {
    sucess: false;
    data: string;
}

export type ApiResponse<T> = ApiSucess<T> | ApiError; //Aqui defino um tipo que pode ser tanto de sucesso quanto de erro, para facilitar o tratamento das respostas da API no front end 