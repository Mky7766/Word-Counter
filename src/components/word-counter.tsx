"use client";

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { setCookie, getCookie } from '@/lib/cookies';
import { Feather, BookText, CaseSensitive } from 'lucide-react';

const WordCounter = () => {
    const [text, setText] = useState('');
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const savedText = getCookie('wordCounterText');
        if (savedText) {
            setText(decodeURIComponent(savedText));
        }
    }, []);

    useEffect(() => {
        if (!isMounted) return;

        const handler = setTimeout(() => {
            setCookie('wordCounterText', encodeURIComponent(text), 365);
        }, 500);

        return () => {
            clearTimeout(handler);
        };
    }, [text, isMounted]);

    const stats = useMemo(() => {
        const words = text.trim().split(/\s+/).filter(Boolean);
        const wordCount = text.trim() === '' ? 0 : words.length;
        const characterCount = text.length;
        return { wordCount, characterCount };
    }, [text]);

    if (!isMounted) {
        return null;
    }

    return (
        <div className="flex justify-center items-center min-h-screen p-4 sm:p-6 md:p-8">
            <Card className="w-full max-w-3xl shadow-xl border-t-4 border-accent transform transition-all duration-500 hover:shadow-2xl">
                <CardHeader className="text-center p-8">
                    <div className="flex justify-center items-center mb-4">
                        <div className="p-4 bg-accent/10 rounded-full">
                            <Feather className="w-8 h-8 text-accent"/>
                        </div>
                    </div>
                    <CardTitle className="font-headline text-4xl font-bold">Persistent Word Counter</CardTitle>
                    <CardDescription className="text-lg text-muted-foreground pt-2">Your text is automatically saved as you type.</CardDescription>
                </CardHeader>
                <CardContent className="px-2 sm:px-6">
                    <Textarea
                        placeholder="Start typing, pasting, or thinking here..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="min-h-[35vh] text-base resize-y w-full p-4 rounded-md border-2 border-dashed border-input focus:border-solid focus:border-accent focus-visible:ring-accent transition-all duration-300"
                        aria-label="Text input area"
                    />
                </CardContent>
                <CardFooter className="flex flex-col sm:flex-row gap-6 sm:gap-12 justify-center items-center p-6">
                    <div className="flex items-center gap-4">
                        <BookText className="w-8 h-8 text-accent" />
                        <div>
                            <p className="text-sm text-muted-foreground">Words</p>
                            <p className="text-3xl font-bold text-accent">{stats.wordCount}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <CaseSensitive className="w-8 h-8 text-accent" />
                        <div>
                            <p className="text-sm text-muted-foreground">Characters</p>
                            <p className="text-3xl font-bold text-accent">{stats.characterCount}</p>
                        </div>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
};

export default WordCounter;
