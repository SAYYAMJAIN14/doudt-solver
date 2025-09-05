"use client";

import { answerQuestionsWithAIChatbot } from "@/ai/flows/answer-questions-with-ai-chatbot";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, Send, User, Bot } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Alert, AlertDescription } from "./ui/alert";

type Message = {
    role: "user" | "bot";
    content: string;
};

export function ChatbotTool({ notes }: { notes: string }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const handleSend = async () => {
        if (!input.trim()) return;
        if (!notes) {
            setError("Please provide some notes to chat about.");
            return;
        }

        const newMessages: Message[] = [...messages, { role: "user", content: input }];
        setMessages(newMessages);
        setInput("");
        setLoading(true);
        setError(null);
        
        try {
            const result = await answerQuestionsWithAIChatbot({ notes, question: input });
            setMessages(prev => [...prev, { role: "bot", content: result.answer }]);
        } catch (e) {
            setError("The AI Tutor is having a problem. Please try again.");
            console.error(e);
            setMessages(newMessages); // Revert to messages before bot response attempt
        }
        setLoading(false);
    };

    return (
        <Card className="flex flex-col h-[600px] md:h-auto lg:h-[734px]">
            <CardHeader>
                <CardTitle className="font-headline">AI Tutor</CardTitle>
                <CardDescription>Ask questions about your notes.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden">
                <ScrollArea className="flex-1 pr-4">
                    <div className="space-y-4">
                        {messages.length === 0 && (
                            <div className="flex items-center justify-center h-full text-muted-foreground">
                                <p>Ask me anything about your notes!</p>
                            </div>
                        )}
                        {messages.map((message, index) => (
                            <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                                {message.role === 'bot' && <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center"><Bot className="h-5 w-5 text-primary"/></div>}
                                <div className={`rounded-lg p-3 max-w-[80%] ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                    <p className="text-sm">{message.content}</p>
                                </div>
                                {message.role === 'user' && <div className="flex-shrink-0 h-8 w-8 rounded-full bg-muted flex items-center justify-center"><User className="h-5 w-5 text-muted-foreground"/></div>}
                            </div>
                        ))}
                         {loading && (
                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center"><Bot className="h-5 w-5 text-primary"/></div>
                                <div className="rounded-lg p-3 bg-muted flex items-center">
                                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </ScrollArea>
                {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
                <div className="flex items-center gap-2 pt-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && !loading && handleSend()}
                        placeholder="Type your question..."
                        disabled={loading || !notes}
                    />
                    <Button onClick={handleSend} disabled={loading || !notes}>
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
