import { IHectorRepository } from "../data/hector.repository";
import { ChatMessage } from "../domain/chat.types";
import { v4 as uuid } from 'uuid';

export class HectorManager {
    constructor(private repository: IHectorRepository) {}

    async loadConversation(sessionId: string): Promise<ChatMessage[]> {
        return this.repository.getConversation(sessionId);
    }

    async sendTextMessage(
        sessionId: string,
        content: string
    ): Promise<{ optimistic: ChatMessage; response: ChatMessage }> {
        const optimistic: ChatMessage = {
            id: uuid(),
            sessionId,
            sender: 'user',
            type: 'text',
            content, 
            createdAt: new Date(),
            status: { type: 'sending' },
        };

        const response = await this.repository.sendTextMessage(
            sessionId,
            content
        );

        return { optimistic, response };
    }

    async sendAudioMessage(
        sessionId: string,
        uri: string
    ): Promise<{ optimistic: ChatMessage; response: ChatMessage }> {
        const optimistic: ChatMessage = {
            id: uuid(),
            sessionId, 
            sender: 'user',
            type: 'audio',
            content: uri,
            createdAt: new Date(),
            status: { type: 'sending' },
        };

        const response = await this.repository.sendAudioMessage(
            sessionId, 
            uri
        );

        return { optimistic, response };
    }

    async clearConversation(sessionId: string): Promise<void> {
        await this.repository.deleteConversation(sessionId);
    }
 
 }