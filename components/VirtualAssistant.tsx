import React, { useState, useRef, useEffect, FormEvent } from 'react';
import { GoogleGenAI, FunctionDeclaration, Type, Chat } from '@google/genai';
import type { ChatMessage } from '../types';

const AGENDAR_CITA_TOOL: FunctionDeclaration = {
  name: 'agendarCita',
  description: 'Agenda una cita para un paciente. Recopila el nombre del paciente, la fecha, la hora y el motivo de la consulta.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      nombre: {
        type: Type.STRING,
        description: 'Nombre completo del paciente.',
      },
      fecha: {
        type: Type.STRING,
        description: 'Fecha deseada para la cita, por ejemplo, "mañana", "25 de diciembre de 2024".',
      },
      hora: {
        type: Type.STRING,
        description: 'Hora deseada para la cita, por ejemplo, "3 PM", "a las 10 de la mañana".',
      },
      motivo: {
        type: Type.STRING,
        description: 'Motivo de la consulta, por ejemplo, "revisión general", "dolor de muela", "limpieza dental".',
      },
    },
    required: ['nombre', 'fecha', 'hora', 'motivo'],
  },
};

const PREDEFINED_QUESTIONS = [
    "¿Qué servicios ofrecen?",
    "Quiero agendar una cita.",
    "¿Cuál es el horario de atención?",
    "¿Dónde están ubicados?",
];

const VirtualAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState('');
  const [showPredefined, setShowPredefined] = useState(true);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !chatRef.current) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      chatRef.current = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: 'Eres un asistente virtual amigable y servicial para el consultorio odontológico del Dr. Nelson González. Tu objetivo es responder preguntas sobre el consultorio y ayudar a los usuarios a agendar citas. Sé conciso y profesional. Si necesitas agendar una cita, utiliza la herramienta `agendarCita`. No inventes información sobre el consultorio que no conozcas.',
          tools: [{ functionDeclarations: [AGENDAR_CITA_TOOL] }],
        },
      });
      setMessages([
        { role: 'model', text: '¡Hola! Soy tu asistente virtual. ¿En qué puedo ayudarte hoy? Puedes preguntarme sobre nuestros servicios o agendar una cita.' }
      ]);
      setShowPredefined(true);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;
    
    setShowPredefined(false);
    const userMessage: ChatMessage = { role: 'user', text: messageText };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      if (!chatRef.current) throw new Error("Chat not initialized");
      let response = await chatRef.current.sendMessage({ message: messageText });

      if (response.functionCalls && response.functionCalls.length > 0) {
        const functionCall = response.functionCalls[0];
        const args = functionCall.args;
        const appointmentJson = JSON.stringify(args, null, 2);

        const modelMessage: ChatMessage = {
            role: 'model',
            text: `¡Perfecto! He preparado la solicitud para tu cita. Por favor, confirma que los datos son correctos. Un miembro de nuestro equipo te contactará para confirmar la disponibilidad.`,
            json: appointmentJson,
        };
        setMessages(prev => [...prev, modelMessage]);

        const functionResponse = await chatRef.current.sendMessage({
            toolResponse: {
                functionResponses: {
                    id: functionCall.id,
                    name: functionCall.name,
                    response: { result: 'Cita pre-agendada con éxito. Pendiente de confirmación.' },
                }
            }
        });
        
        setMessages(prev => [...prev, { role: 'model', text: functionResponse.text }]);
      } else {
        const modelMessage: ChatMessage = { role: 'model', text: response.text };
        setMessages(prev => [...prev, modelMessage]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'Lo siento, ha ocurrido un error. Por favor, inténtalo de nuevo más tarde.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
    setInput('');
  };
  
  const handlePredefinedClick = (question: string) => {
    sendMessage(question);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 bg-cyan-600 text-white rounded-full p-4 shadow-lg hover:bg-cyan-700 transition-transform duration-300 hover:scale-110 z-[100]"
        aria-label="Abrir asistente virtual"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>

      <div className={`fixed bottom-24 right-8 w-[90vw] max-w-md h-[70vh] max-h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col transition-all duration-300 ease-in-out z-[100] ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
        <div className="bg-cyan-600 text-white p-4 rounded-t-2xl flex justify-between items-center flex-shrink-0">
          <h3 className="font-bold text-lg">Asistente Virtual</h3>
          <button onClick={() => setIsOpen(false)} aria-label="Cerrar asistente virtual">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-1 p-4 overflow-y-auto bg-slate-50">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-xl max-w-xs md:max-w-sm ${msg.role === 'user' ? 'bg-cyan-500 text-white' : 'bg-slate-200 text-slate-800'}`}>
                  <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                  {msg.json && (
                    <div className="mt-2 bg-slate-800 text-white p-3 rounded-lg">
                      <pre className="text-xs whitespace-pre-wrap font-mono"><code>{msg.json}</code></pre>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {showPredefined && (
                 <div className="py-2">
                    <p className="text-xs text-slate-500 mb-2 text-center">O intenta con una de estas preguntas:</p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {PREDEFINED_QUESTIONS.map((q) => (
                            <button 
                                key={q}
                                onClick={() => handlePredefinedClick(q)}
                                className="text-sm bg-white border border-slate-300 rounded-full px-3 py-1 hover:bg-slate-100 transition-colors"
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                 </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                  <div className="bg-slate-200 text-slate-800 p-3 rounded-xl">
                      <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                          <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                      </div>
                  </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-white rounded-b-2xl">
          <form onSubmit={handleFormSubmit} className="flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu mensaje..."
              className="flex-1 px-4 py-2 border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
              disabled={isLoading}
              aria-label="Mensaje para el asistente virtual"
            />
            <button type="submit" disabled={isLoading || !input.trim()} className="bg-cyan-600 text-white rounded-full p-3 disabled:bg-slate-400 disabled:cursor-not-allowed hover:bg-cyan-700 transition-colors" aria-label="Enviar mensaje">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 0010 16.57l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default VirtualAssistant;
