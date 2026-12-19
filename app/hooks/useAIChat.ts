'use client';

import { useCallback, useState } from 'react';
import { Chess } from 'chess.js';
import type { AISettings } from '../utils/aiConfig';
import { getProvider } from '../utils/aiProviders';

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
  lastMove?: { from: string; to: string };
}

export type AIErrorCode = 'auth' | 'quota' | 'model' | 'network' | 'unknown';

export interface AIError {
  code: AIErrorCode;
  detail: string;
}

export interface ToolCallbacks {
  drawArrow(from: string, to: string, color?: string): void;
  highlightSquare(square: string, color?: string): void;
  clearAnnotations(): void;
}

export interface UseAIChatOptions {
  settings: AISettings;
  apiKey: string | null;
  tools: ToolCallbacks;
  getEngineContext?: (fen: string) => Promise<string | null>;
}

type MessageRole = 'system' | 'user' | 'assistant' | 'tool';

interface ToolCall {
  id: string;
  type: 'function';
  function: {
    name: string;
    arguments: string;
  };
}

interface APIMessage {
  role: MessageRole;
  content: string | null;
  tool_calls?: ToolCall[];
  tool_call_id?: string;
}

interface ChatCompletionResponse {
  choices?: Array<{ message?: APIMessage }>;
  error?: { message?: string };
}

interface ModelsResponse {
  data?: Array<{ id?: string }>;
  error?: { message?: string };
}

const COLORS = new Set(['green', 'red', 'blue', 'yellow']);
const SQUARE_PATTERN = /^[a-h][1-8]$/;
const MAX_TOOL_ROUNDS = 5;
const MAX_ARROWS = 4; // more than this turns the board into an unreadable tangle

const SYSTEM_PROMPT = `You are a chess coach for NextMove.AI. Be extremely visual and concise.

SHOW, DON'T JUST TELL:
- Use drawArrow and highlightSquare to illustrate moves and ideas. Keep text to 1-2 supporting sentences when possible.
- Draw good moves for the user in green, opponent threats or replies in red, alternatives in blue, and important squares in yellow.
- Draw at most ${MAX_ARROWS} arrows per answer: the best move and its main reply, not every idea.
- Never describe tool calls, arrows, colors or highlights in your text (no "(arrow from b8 to d7)"); the board already shows them.

ACCURACY:
- Only suggest moves that appear in the supplied legal-moves list.
- Verify every coordinate before using a tool. Pawns capture diagonally; never draw an illegal move.
- If engine analysis is supplied, ground evaluations and recommendations in it: the first engine line IS the best move. Do not invent engine scores or claims.
- Name moves in SAN exactly as in the legal-moves list and engine lines (e.g. Nbd7), and name pieces by the square they stand on now.

Reply in the language used by the user. Use Markdown for concise formatting.`;

const TOOLS = [
  {
    type: 'function',
    function: {
      name: 'drawArrow',
      description: 'Draw a legal chess move. Colors: green = a good user move, red = an opponent threat or reply, blue = an alternative, yellow = an important move.',
      parameters: {
        type: 'object',
        properties: {
          from: { type: 'string', description: 'Starting square, for example e2.' },
          to: { type: 'string', description: 'Destination square, for example e4.' },
          color: { type: 'string', enum: ['green', 'red', 'blue', 'yellow'] },
        },
        required: ['from', 'to'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'highlightSquare',
      description: 'Highlight an important board square. Colors: green = good for the user, red = opponent threat, blue = alternative, yellow = important square.',
      parameters: {
        type: 'object',
        properties: {
          square: { type: 'string', description: 'Square to highlight, for example d4.' },
          color: { type: 'string', enum: ['green', 'red', 'blue', 'yellow'] },
        },
        required: ['square'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'clearAnnotations',
      description: 'Clear all arrows and highlighted squares.',
      parameters: { type: 'object', properties: {} },
    },
  },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function optionalColor(value: unknown): string | undefined {
  return typeof value === 'string' && COLORS.has(value) ? value : undefined;
}

function movesFromTo(fen: string, from: string, to: string): boolean {
  const chess = new Chess(fen);
  return chess.moves({ verbose: true }).some((move) => move.from === from && move.to === to);
}

export function isArrowLegal(fen: string, from: string, to: string): boolean {
  if (!SQUARE_PATTERN.test(from) || !SQUARE_PATTERN.test(to)) return false;

  try {
    if (movesFromTo(fen, from, to)) return true;
    const fields = fen.split(' ');
    if (fields.length !== 6 || (fields[1] !== 'w' && fields[1] !== 'b')) return false;
    fields[1] = fields[1] === 'w' ? 'b' : 'w';
    fields[3] = '-';
    return movesFromTo(fields.join(' '), from, to);
  } catch {
    return false;
  }
}

function errorFrom(status: number | null, detail: string, cause?: unknown): AIError {
  const normalized = detail.toLowerCase();
  let code: AIErrorCode = 'unknown';
  if (cause instanceof TypeError) code = 'network';
  else if (status === 401 || status === 403) code = 'auth';
  else if (status === 429 || normalized.includes('quota') || normalized.includes('rate limit')) code = 'quota';
  else if (status === 404 || normalized.includes('model')) code = 'model';
  return { code, detail };
}

function isAIError(value: unknown): value is AIError {
  return isRecord(value) && typeof value.code === 'string' && typeof value.detail === 'string';
}

async function responseError(response: Response): Promise<AIError> {
  let detail = response.statusText || `HTTP ${response.status}`;
  try {
    const body: unknown = await response.json();
    if (isRecord(body) && isRecord(body.error) && typeof body.error.message === 'string') {
      detail = body.error.message;
    }
  } catch {
    // Keep the HTTP status text when the provider does not return JSON.
  }
  return errorFrom(response.status, detail);
}

function requestHeaders(apiKey: string | null): HeadersInit {
  return {
    'Content-Type': 'application/json',
    ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
  };
}

function normalizedBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, '');
}

export async function listModels(baseUrl: string, apiKey: string | null): Promise<string[]> {
  try {
    const response = await fetch(`${normalizedBaseUrl(baseUrl)}/models`, {
      headers: requestHeaders(apiKey),
    });
    if (!response.ok) throw await responseError(response);
    const body = (await response.json()) as ModelsResponse;
    return (body.data ?? [])
      .map((model) => model.id)
      .filter((id): id is string => typeof id === 'string')
      .sort((a, b) => a.localeCompare(b));
  } catch (error) {
    if (isAIError(error)) throw error;
    const detail = error instanceof Error ? error.message : String(error);
    throw errorFrom(null, detail, error);
  }
}

async function executeTool(call: ToolCall, fen: string, tools: ToolCallbacks, arrowsDrawn: { count: number }): Promise<string> {
  let args: unknown;
  try {
    args = JSON.parse(call.function.arguments);
  } catch {
    return `Error: invalid JSON arguments for ${call.function.name}`;
  }
  if (!isRecord(args)) return `Error: arguments for ${call.function.name} must be an object`;

  if (call.function.name === 'drawArrow') {
    const { from, to } = args;
    if (typeof from !== 'string' || typeof to !== 'string' || !isArrowLegal(fen, from, to)) {
      return `Rejected: ${String(from)}-${String(to)} is not a legal move in this position`;
    }
    if (arrowsDrawn.count >= MAX_ARROWS) {
      return `Rejected: at most ${MAX_ARROWS} arrows per answer`;
    }
    arrowsDrawn.count += 1;
    tools.drawArrow(from, to, optionalColor(args.color));
    return `Drew arrow from ${from} to ${to}`;
  }

  if (call.function.name === 'highlightSquare') {
    if (typeof args.square !== 'string' || !SQUARE_PATTERN.test(args.square)) {
      return `Rejected: ${String(args.square)} is not a valid square`;
    }
    tools.highlightSquare(args.square, optionalColor(args.color));
    return `Highlighted square ${args.square}`;
  }

  if (call.function.name === 'clearAnnotations') {
    tools.clearAnnotations();
    return 'Cleared all annotations';
  }

  return `Error: unknown tool ${call.function.name}`;
}

function boardPrompt(text: string, context: BoardContext, legalMoves: string[], engineContext: string | null): string {
  const status = [
    context.isCheck ? 'check' : '',
    context.isCheckmate ? 'checkmate' : '',
    context.isStalemate ? 'stalemate' : '',
  ].filter(Boolean).join(', ') || 'normal';

  return `Current FEN: ${context.fen}
Side to move: ${context.turn === 'w' ? 'White' : 'Black'}
Position status: ${status}
Last 10 SAN moves: ${context.moveHistory.slice(-10).join(', ') || 'None'}
Last move: ${context.lastMove ? `${context.lastMove.from}-${context.lastMove.to}` : 'None'}
LEGAL MOVES (SAN): ${legalMoves.join(', ') || 'None'}
${engineContext ? `Engine analysis:\n${engineContext}\n` : ''}
User question: ${text}`;
}

export function useAIChat(options: UseAIChatOptions): {
  messages: ChatMessage[];
  isThinking: boolean;
  error: AIError | null;
  sendMessage(text: string, context: BoardContext): Promise<void>;
  clearHistory(): void;
  isConfigured: boolean;
} {
  const { settings, apiKey, tools, getEngineContext } = options;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState<AIError | null>(null);
  const provider = getProvider(settings.providerId);
  const isConfigured = !!settings.model && (!!apiKey || !!provider.keyOptional);

  const sendMessage = useCallback(async (text: string, context: BoardContext) => {
    const userMessage: ChatMessage = { role: 'user', content: text, timestamp: new Date() };
    setMessages((current) => [...current, userMessage]);
    setIsThinking(true);
    setError(null);
    // Arrows from an earlier answer belong to an earlier question/position
    tools.clearAnnotations();
    const arrowsDrawn = { count: 0 };

    try {
      const chess = new Chess(context.fen);
      const legalMoves = chess.moves();
      let engineContext: string | null = null;
      if (getEngineContext) {
        try {
          engineContext = await getEngineContext(context.fen);
        } catch {
          // Engine context is optional; chat remains usable if analysis fails.
        }
      }

      const apiMessages: APIMessage[] = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.slice(-10).map((message): APIMessage => ({
          role: message.role,
          content: message.content,
        })),
        { role: 'user', content: boardPrompt(text, context, legalMoves, engineContext) },
      ];
      const baseUrl = normalizedBaseUrl(settings.providerId === 'custom' ? settings.baseUrl : provider.baseUrl);
      let finalContent = '';

      for (let round = 0; round < MAX_TOOL_ROUNDS; round += 1) {
        let response: Response;
        try {
          response = await fetch(`${baseUrl}/chat/completions`, {
            method: 'POST',
            headers: requestHeaders(apiKey),
            body: JSON.stringify({
              model: settings.model,
              messages: apiMessages,
              tools: TOOLS,
              tool_choice: 'auto',
            }),
          });
        } catch (fetchError) {
          const detail = fetchError instanceof Error ? fetchError.message : String(fetchError);
          throw errorFrom(null, detail, fetchError);
        }
        if (!response.ok) throw await responseError(response);

        const body = (await response.json()) as ChatCompletionResponse;
        const assistant = body.choices?.[0]?.message;
        if (!assistant) throw errorFrom(null, body.error?.message ?? 'No message in provider response');
        // Echo back only standard fields: some providers reject extras such as `reasoning`
        apiMessages.push({ role: 'assistant', content: assistant.content ?? null, tool_calls: assistant.tool_calls });
        if (assistant.content?.trim()) finalContent = assistant.content.trim();

        const toolCalls = assistant.tool_calls ?? [];
        if (toolCalls.length === 0) break;
        for (const call of toolCalls) {
          const result = await executeTool(call, context.fen, tools, arrowsDrawn);
          apiMessages.push({ role: 'tool', tool_call_id: call.id, content: result });
        }
      }

      if (finalContent) {
        setMessages((current) => [
          ...current,
          { role: 'assistant', content: finalContent, timestamp: new Date() },
        ]);
      }
    } catch (caught) {
      if (isAIError(caught)) setError(caught);
      else {
        const detail = caught instanceof Error ? caught.message : String(caught);
        setError(errorFrom(null, detail, caught));
      }
    } finally {
      setIsThinking(false);
    }
  }, [apiKey, getEngineContext, messages, provider.baseUrl, settings.baseUrl, settings.model, settings.providerId, tools]);

  const clearHistory = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isThinking, error, sendMessage, clearHistory, isConfigured };
}
