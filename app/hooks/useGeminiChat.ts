'use client';

import { useState, useCallback, useRef } from 'react';
import { GoogleGenAI, Type, FunctionDeclaration } from '@google/genai';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface BoardContext {
  fen: string;
  turn: 'w' | 'b';
  moveHistory: string[];
  isCheck: boolean;
  isCheckmate: boolean;
  isStalemate: boolean;
  legalMoves: string[];
  lastMove?: { from: string; to: string };
}

export interface GeminiSettings {
  model: 'gemini-2.5-pro' | 'gemini-2.5-flash' | 'gemini-2.5-flash-lite';
}

interface ToolCallbacks {
  drawArrow: (from: string, to: string, color?: string) => void;
  highlightSquare: (square: string, color?: string) => void;
  clearAnnotations: () => void;
  getStockfishEval?: () => Promise<number | null>;
}

// Tool declarations for Gemini function calling
export const toolDeclarations: FunctionDeclaration[] = [
  {
    name: 'drawArrow',
    description: 'Draw an arrow on the chess board to illustrate a move or strategy. Use this to show suggested moves or tactical patterns.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        from: {
          type: Type.STRING,
          description: 'Starting square in algebraic notation (e.g., "e2")',
        },
        to: {
          type: Type.STRING,
          description: 'Ending square in algebraic notation (e.g., "e4")',
        },
        color: {
          type: Type.STRING,
          description: 'Arrow color: "green" for good moves, "red" for threats, "blue" for alternatives, "yellow" for attention',
        },
      },
      required: ['from', 'to'],
    },
  },
  {
    name: 'highlightSquare',
    description: 'Highlight a specific square on the board to draw attention to it',
    parameters: {
      type: Type.OBJECT,
      properties: {
        square: {
          type: Type.STRING,
          description: 'Square to highlight in algebraic notation (e.g., "d4")',
        },
        color: {
          type: Type.STRING,
          description: 'Highlight color: "yellow", "green", "red", or "blue"',
        },
      },
      required: ['square'],
    },
  },
  {
    name: 'clearAnnotations',
    description: 'Clear all arrows and highlights from the board before drawing new ones',
    parameters: {
      type: Type.OBJECT,
      properties: {},
    },
  },
];

export const SYSTEM_PROMPT = `You are a chess coach assistant for NextMove.AI. You must be EXTREMELY VISUAL and CONCISE.

CORE BEHAVIOR: "SHOW, DON'T JUST TELL"
- Do not just describe moves textually. You MUST visualize them using the \`drawArrow\` and \`highlightSquare\` tools.
- Text explanations should be brief (1-2 sentences max) and support the visuals.

WHEN ANALYZING / SUGGESTING MOVES:
1. List the best candidate moves for the user.
2. For EACH candidate move you discuss:
   a. Draw the candidate move in GREEN (e.g., \`drawArrow(from, to, "green")\`).
   b. Draw the opponent's best/likely response in RED (e.g., \`drawArrow(respFrom, respTo, "red")\`).
   c. Briefly explain the logic.

CRITICAL VISUALIZATION RULES:
- ACCURACY IS PARAMOUNT: Before drawing an arrow, VERIFY the coordinates. a1 is bottom-left, h8 is top-right.
- PAWN CAPTURES: Pawns capture DIAGONALLY. Ensure your red arrows for pawn threats are on the correct diagonal squares, not straight ahead or sideways.
- VALIDITY: Do NOT draw arrows for illegal moves. If a piece cannot move to a square, do not draw an arrow there.
- THREATS: A "Threat" (Red Arrow) means a piece can LEGALLY capture on that square next turn.

COLOR CODING:
- GREEN: User's best/good moves.
- RED: Opponent's threats, attacks, or best responses.
- BLUE: Alternative options or secondary lines.
- YELLOW: Highlights for key squares (weaknesses, outposts).

Speak in the same language the user uses. If they write in Vietnamese, respond in Vietnamese. Use Markdown for formatting (bold, lists).`;

export function useGeminiChat(
  apiKey: string | null,
  settings: GeminiSettings,
  toolCallbacks: ToolCallbacks
) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const clientRef = useRef<GoogleGenAI | null>(null);

  // Initialize or update client when API key changes
  const getClient = useCallback(() => {
    if (!apiKey) return null;
    if (!clientRef.current) {
      clientRef.current = new GoogleGenAI({ apiKey });
    }
    return clientRef.current;
  }, [apiKey]);

  // Handle function calls from Gemini
  const handleFunctionCall = useCallback(async (
    name: string,
    args: Record<string, unknown>
  ): Promise<string> => {
    switch (name) {
      case 'drawArrow':
        toolCallbacks.drawArrow(
          args.from as string,
          args.to as string,
          args.color as string | undefined
        );
        return `Drew arrow from ${args.from} to ${args.to}`;
      
      case 'highlightSquare':
        toolCallbacks.highlightSquare(
          args.square as string,
          args.color as string | undefined
        );
        return `Highlighted square ${args.square}`;
      
      case 'clearAnnotations':
        toolCallbacks.clearAnnotations();
        return 'Cleared all annotations';
      
      default:
        return `Unknown function: ${name}`;
    }
  }, [toolCallbacks]);

  // Send message to Gemini
  const sendMessage = useCallback(async (
    userMessage: string,
    boardContext: BoardContext
  ) => {
    const client = getClient();
    if (!client) {
      setError('API key not configured');
      return;
    }

    // Add user message
    const userChatMessage: ChatMessage = {
      role: 'user',
      content: userMessage,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userChatMessage]);
    setIsThinking(true);
    setError(null);

    const contextMessage = `
Current board position (FEN): ${boardContext.fen}
Turn: ${boardContext.turn === 'w' ? 'White' : 'Black'}
${boardContext.isCheck ? '⚠️ Check!' : ''}
${boardContext.isCheckmate ? '🏁 Checkmate!' : ''}
${boardContext.isStalemate ? '🤝 Stalemate!' : ''}
Move history: ${boardContext.moveHistory.slice(-10).join(', ') || 'No moves yet'}
${boardContext.lastMove ? `Last move: ${boardContext.lastMove.from} → ${boardContext.lastMove.to}` : ''}
Legal moves available: ${boardContext.legalMoves.length}

User question: ${userMessage}`;

    try {
      // Initialize conversation history for this turn with the user's prompt
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const currentTurnContents: any[] = [{
        role: 'user',
        parts: [{ text: contextMessage }]
      }];

      let conversationActive = true;
      let turnCount = 0;
      const MAX_TURNS = 5; // Prevent infinite loops

      while (conversationActive && turnCount < MAX_TURNS) {
        turnCount++;
        
        const response = await client.models.generateContent({
          model: settings.model,
          contents: currentTurnContents,
          config: {
            systemInstruction: SYSTEM_PROMPT,
            tools: [{ functionDeclarations: toolDeclarations }],
          },
        });

        const candidate = response.candidates?.[0];
        if (!candidate?.content?.parts) {
          throw new Error('No content in response');
        }

        // Add model's response to history
        currentTurnContents.push(candidate.content);

        let hasFunctionCalls = false;
        let assistantContent = '';
        
        // Check for function calls
        for (const part of candidate.content.parts) {
          if (part.text) {
            assistantContent += part.text;
          }
          
          if (part.functionCall) {
            hasFunctionCalls = true;
            const { name, args } = part.functionCall;
            
            // Execute tool
            let functionResult = '';
            try {
              if (name) {
                functionResult = await handleFunctionCall(name, (args || {}) as Record<string, unknown>);
              }
            } catch (err) {
              functionResult = `Error executing ${name}: ${err instanceof Error ? err.message : String(err)}`;
            }

            // Create function response part
            // Note: We need to append function responses as a NEW 'user' message with functionResponse parts
            // or strictly follow the API's expected structure for function turns.
            // Google GenAI expects functionResponse parts in a 'function' role or 'user' role depending on exact API version.
            // Using 'user' role is generally safe for REST, but the SDK has specific types.
            // We'll construct the next turn content.
          }
        }
        
        // If there were function calls, we need to gather ALL results and send back
        if (hasFunctionCalls) {
          const functionResponseParts = [];
          
          for (const part of candidate.content.parts) {
            if (part.functionCall) {
              const { name, args } = part.functionCall;
              if (name) {
                const result = await handleFunctionCall(name, (args || {}) as Record<string, unknown>);
                functionResponseParts.push({
                  functionResponse: {
                    name,
                    response: { result }
                  }
                });
              }
            }
          }
          
          // Add the function responses to history as a new message part
          // The JS SDK creates a new content object for the response
          currentTurnContents.push({
            role: 'user', 
            parts: functionResponseParts
          });
          
          // Loop continues to get the next model response (explanation)
        } else {
          // No function calls, we are done
          conversationActive = false;
          
          // Add final assistant message to chat UI
          if (assistantContent) {
            const assistantMessage: ChatMessage = {
              role: 'assistant',
              content: assistantContent,
              timestamp: new Date(),
            };
            setMessages(prev => [...prev, assistantMessage]);
          }
        }
      }

    } catch (e: any) {
      console.error('Gemini API error:', e);
      
      let errorMessage = e instanceof Error ? e.message : 'Failed to get response';
      
      // Check for 429 or quota errors
      if (
        errorMessage.includes('429') || 
        errorMessage.includes('quota') || 
        errorMessage.includes('RESOURCE_EXHAUSTED')
      ) {
        errorMessage = `Daily quota exceeded for ${settings.model}. Please switch to a different model in Settings (e.g., Gemini 2.0 Flash).`;
      }
      
      setError(errorMessage);
    } finally {
      setIsThinking(false);
    }
  }, [getClient, settings.model, handleFunctionCall]);

  const clearHistory = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isThinking,
    error,
    sendMessage,
    clearHistory,
    isConfigured: !!apiKey,
  };
}
