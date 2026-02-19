import { MessageDTO } from "./dtos";
import { ChatMessage } from "../domain/chat.types";

export function mapMessageDTOToChatMessage(dto: MessageDTO): ChatMessage {
    return {
        id: dto.id,
        sessionId: dto.sessionId,
        sender: dto.sender,
        type: dto.type,
        content: dto.content,
        createdAt: new Date(dto.created_at),
        status: { type: 'sent'},
    }
}
//Aqui é a função que mapeia um MessageDTO para um ChatMessage, convertendo o campo 'created_at' de string para Date e definindo o status inicial como 'sent'. Essa função é útil para transformar os dados recebidos da API em um formato mais adequado para uso no front end.