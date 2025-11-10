"use client";

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { setCookie, getCookie } from '@/lib/cookies';
import { Feather, BookText, CaseSensitive, Pilcrow, CaseLower, CaseUpper, Copy, ClipboardPaste, Trash2, ChevronDown } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const WordCounter = () => {
    const [text, setText] = useState('');
    const [isMounted, setIsMounted] = useState(false);
    const { toast } = useToast();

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
    
    const handleUppercase = () => {
        setText(text.toUpperCase());
    };

    const handleLowercase = () => {
        setText(text.toLowerCase());
    };

    const handleSentenceCase = () => {
        setText(text.toLowerCase().replace(/(^\w{1}|\.\s*\w{1})/gm, (c) => c.toUpperCase()));
    };

    const handleTitleCase = () => {
        setText(text.toLowerCase().replace(/\b\w/g, s => s.toUpperCase()));
    };

    const handleCopy = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                toast({
                    title: "Copied!",
                    description: "Text copied to clipboard.",
                });
            });
        }
    };

    const handlePaste = async () => {
        if (navigator.clipboard) {
            const pastedText = await navigator.clipboard.readText();
            setText(text + pastedText);
        }
    };

    const handleClear = () => {
        setText('');
    };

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
        <div className="flex flex-col h-full">
            <Card className="flex flex-col flex-grow w-full rounded-none border-0 shadow-none">
                <CardHeader className="text-center p-8">
                    <div className="flex justify-center items-center mb-4">
                        <div className="p-4 bg-accent/10 rounded-full">
                            <Feather className="w-8 h-8 text-accent"/>
                        </div>
                    </div>
                    <CardTitle className="font-headline text-4xl font-bold">Persistent Word Counter</CardTitle>
                    <CardDescription className="text-lg text-muted-foreground pt-2">Your text is automatically saved as you type.</CardDescription>
                </CardHeader>
                <CardContent className="px-2 sm:px-6 flex-grow flex flex-col">
                    <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
                        <div className="flex gap-2 flex-wrap">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline">
                                        Transform Case
                                        <ChevronDown className="ml-2 h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onClick={handleUppercase}>
                                        <CaseUpper className="mr-2 h-4 w-4" />
                                        <span>Uppercase</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={handleLowercase}>
                                        <CaseLower className="mr-2 h-4 w-4" />
                                        <span>Lowercase</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={handleSentenceCase}>
                                        <Pilcrow className="mr-2 h-4 w-4" />
                                        <span>Sentence Case</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={handleTitleCase}>
                                        <CaseUpper className="mr-2 h-4 w-4" />
                                        <span>Title Case</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <Button variant="outline" onClick={handleCopy}><Copy className="mr-2" /> Copy</Button>
                            <Button variant="outline" onClick={handlePaste}><ClipboardPaste className="mr-2" /> Paste</Button>
                        </div>
                        <Button variant="outline" onClick={handleClear}><Trash2 className="mr-2" /> Clear</Button>
                    </div>
                    <Textarea
                        placeholder="Start typing, pasting, or thinking here..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="flex-grow w-full text-base resize-none p-4 rounded-md border-2 border-dashed border-input focus:border-solid focus:border-accent focus-visible:ring-accent transition-all duration-300 min-h-[400px]"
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
