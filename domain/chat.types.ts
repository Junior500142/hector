export type MessageSender = 'user' | 'bot'; //Aqui defino os tipos possíveis de sender
export type MessageType = 'text' | 'audio'; //Aqui defino os tipos possíveis de mensagem

export type MessageStatus = 
    | { type: 'idle' }
    | { type: 'sending' }
    | { type: 'sent' }
    | { type: 'error'; error: string }; //Aqui é um tipo discriminado para o status da mensagem, onde 'error' tem um campo adicional para a mensagem de erro

export interface ChatMessage {
    id: string;
    sessionId: string;
    sender: MessageSender;
    type: MessageType;
    content: string;
    createdAt: Date;
    status: MessageStatus;
} //Aqui é a interface que define a estrutura de uma mensagem de chat, incluindo o status que pode ser um dos tipos definidos acima