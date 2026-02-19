import { IHectorRepository } from './hector.repository';
import { ApiResponse, MessageDTO } from './dtos';
import { mapMessageDTOToModel } from './mappers';
import { ChatMessage } from '../domain/chat.types';

const BASE_URL = 'https://api.hector.com';

export class HectorApiRepository implements IHectorRepository {
  async sendTextMessage(
    sessionId: string,
    message: string
  ): Promise<ChatMessage> {
    const response = await fetch(`${BASE_URL}/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: sessionId, message }),
    });

    const json: ApiResponse<MessageDTO> = await response.json();

    if (!json.success) {
      throw new Error(json.error);
    }

    return mapMessageDTOToModel(json.data);
  }

  async sendAudioMessage(
    sessionId: string,
    audioUri: string
  ): Promise<ChatMessage> {
    const formData = new FormData();
    formData.append('session_id', sessionId);
    formData.append('audio', {
      uri: audioUri,
      name: 'audio.m4a',
      type: 'audio/m4a',
    } as any);

    const response = await fetch(`${BASE_URL}/audio`, {
      method: 'POST',
      body: formData,
    });

    const json: ApiResponse<MessageDTO> = await response.json();

    if (!json.success) {
      throw new Error(json.error);
    }

    return mapMessageDTOToModel(json.data);
  }

  async getConversation(sessionId: string): Promise<ChatMessage[]> {
    const response = await fetch(`${BASE_URL}/conversation/${sessionId}`);
    const json: ApiResponse<MessageDTO[]> = await response.json();

    if (!json.success) {
      throw new Error(json.error);
    }

    return json.data.map(mapMessageDTOToModel);
  }

  async deleteConversation(sessionId: string): Promise<void> {
    const response = await fetch(`${BASE_URL}/conversation/${sessionId}`, {
      method: 'DELETE',
    });

    const json: ApiResponse<null> = await response.json();

    if (!json.success) {
      throw new Error(json.error);
    }
  }
}
