import { ChatMessage } from "../domain/chat.types";

export interface IHectorRepository {
    sendTextMessage(
        sessionId: string,
        message: string
    ): Promise<ChatMessage>;

    sendAudioMessage(
        sessionId: string,
        audioUri: string
    ): Promise<ChatMessage>;

    getConversation(sessionId: string): Promise<ChatMessage[]>;

    deleteConversation(sessionId: string): Promise<void>;
} //Aqui é a interface do repositório, definindo os métodos que serão implementados para enviar mensagens de texto e áudio, obter a conversa e deletar a conversa. Cada método retorna uma Promise, indicando que são operações assíncronas.