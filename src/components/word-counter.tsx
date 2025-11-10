"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Feather, BookText, CaseSensitive, Pilcrow, CaseLower, CaseUpper, Copy, ClipboardPaste, Trash2, ChevronDown, History, Undo, Redo, Download, Printer } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';

type Activity = {
    timestamp: number;
    wordCount: number;
    characterCount: number;
};

interface WordCounterProps {
    pageTitle?: string;
    pageDescription?: string;
    language?: 'en' | 'hi';
}

const WordCounter = ({
    pageTitle = "Persistent Word Counter",
    pageDescription = "Your text is automatically saved as you type.",
    language = 'en'
}: WordCounterProps) => {
    const localStorageKeyText = language === 'hi' ? 'hindiWordCounterText' : 'wordCounterText';
    const localStorageKeyLog = language === 'hi' ? 'hindiWordCounterActivityLog' : 'wordCounterActivityLog';

    const [history, setHistory] = useState(['']);
    const [currentHistoryIndex, setCurrentHistoryIndex] = useState(0);
    const text = history[currentHistoryIndex];
    
    const [activityLog, setActivityLog] = useState<Activity[]>([]);
    const [isMounted, setIsMounted] = useState(false);
    const { toast } = useToast();
    const lastSavedText = useRef('');

    const setText = (newText: string | ((prevText: string) => string)) => {
        const resolvedText = typeof newText === 'function' ? newText(text) : newText;
        if (resolvedText === text) return;
        const newHistory = history.slice(0, currentHistoryIndex + 1);
        newHistory.push(resolvedText);
        setHistory(newHistory);
        setCurrentHistoryIndex(newHistory.length - 1);
    };
    
    useEffect(() => {
        setIsMounted(true);
        try {
            const savedText = localStorage.getItem(localStorageKeyText);
            const savedActivityLog = localStorage.getItem(localStorageKeyLog);
            if (savedText) {
                setHistory([savedText]);
                setCurrentHistoryIndex(0);
                lastSavedText.current = savedText;
            }
            if (savedActivityLog) {
                setActivityLog(JSON.parse(savedActivityLog));
            }
        } catch (error) {
            console.error("Failed to read from localStorage", error);
        }
    }, [localStorageKeyText, localStorageKeyLog]);

    const stats = useMemo(() => {
        if (language === 'hi') {
            const hindiText = text.trim();
            // Hindi word counting logic
            const words = hindiText.split(/[\s\u200B-\u200D\uFEFF]+/).filter(word => {
                // Filter out punctuation and empty strings
                return word.length > 0 && !/^[.,।!?]+$/.test(word);
            });
            return {
                wordCount: hindiText === '' ? 0 : words.length,
                characterCount: text.length
            };
        }
        // English (and other space-separated languages) word counting logic
        const words = text.trim().split(/\s+/).filter(Boolean);
        const wordCount = text.trim() === '' ? 0 : words.length;
        const characterCount = text.length;
        return { wordCount, characterCount };
    }, [text, language]);

    useEffect(() => {
        if (!isMounted) return;

        const handler = setTimeout(() => {
            if (text === lastSavedText.current) return;

            try {
                localStorage.setItem(localStorageKeyText, text);
                lastSavedText.current = text;

                const newActivity: Activity = {
                    timestamp: Date.now(),
                    wordCount: stats.wordCount,
                    characterCount: stats.characterCount,
                };
                const updatedLog = [newActivity, ...activityLog].slice(0, 50); // Keep last 50 entries
                setActivityLog(updatedLog);
                localStorage.setItem(localStorageKeyLog, JSON.stringify(updatedLog));
            } catch (error) {
                console.error("Failed to write to localStorage", error);
            }
        }, 1000); // Save after 1 second of inactivity

        return () => {
            clearTimeout(handler);
        };
    }, [text, isMounted, stats.wordCount, stats.characterCount, activityLog, localStorageKeyText, localStorageKeyLog]);

    const handleUndo = useCallback(() => {
        if (currentHistoryIndex > 0) {
            setCurrentHistoryIndex(currentHistoryIndex - 1);
        }
    }, [currentHistoryIndex]);

    const handleRedo = useCallback(() => {
        if (currentHistoryIndex < history.length - 1) {
            setCurrentHistoryIndex(currentHistoryIndex + 1);
        }
    }, [currentHistoryIndex, history.length]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if ((event.ctrlKey || event.metaKey) && event.key === 'z') {
                event.preventDefault();
                handleUndo();
            } else if ((event.ctrlKey || event.metaKey) && (event.key === 'y' || (event.shiftKey && (event.key === 'Z' || event.key === 'z')))) {
                event.preventDefault();
                handleRedo();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleUndo, handleRedo]);
    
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
            }, () => {
                 toast({
                    variant: "destructive",
                    title: "Failed to copy",
                    description: "Could not copy text to clipboard.",
                });
            });
        }
    };

    const handlePaste = async () => {
        if (navigator.clipboard) {
            try {
                const pastedText = await navigator.clipboard.readText();
                setText(current => current + pastedText);
            } catch (error) {
                 toast({
                    variant: "destructive",
                    title: "Failed to paste",
                    description: "Could not read text from clipboard.",
                });
            }
        }
    };

    const handleClear = () => {
        setText('');
        setActivityLog([]);
        try {
           localStorage.removeItem(localStorageKeyLog);
           localStorage.removeItem(localStorageKeyText);
        } catch (error) {
           console.error("Failed to clear items from localStorage", error);
        }
    };

    const handleClearActivity = () => {
        setActivityLog([]);
        try {
           localStorage.removeItem(localStorageKeyLog);
        } catch (error) {
           console.error("Failed to clear activity log from localStorage", error);
        }
        toast({
            title: "Activity log cleared.",
        });
    }

    const handleDownload = (format: 'txt' | 'pdf' | 'doc') => {
        const filename = `word-counter-${new Date().toISOString()}`;
        switch (format) {
            case 'txt':
                const blobTxt = new Blob([text], { type: 'text/plain;charset=utf-8' });
                saveAs(blobTxt, `${filename}.txt`);
                break;
            case 'pdf':
                const doc = new jsPDF();
                // Split text into lines that fit the page width
                const splitText = doc.splitTextToSize(text, 180);
                doc.text(splitText, 10, 10);
                doc.save(`${filename}.pdf`);
                break;
            case 'doc':
                 const content = `
                    <!DOCTYPE html>
                    <html>
                    <head>
                    <meta charset="UTF-8">
                    <title>${filename}</title>
                    </head>
                    <body>
                    ${text.replace(/\n/g, '<br>')}
                    </body>
                    </html>
                `;
                const blobDoc = new Blob([content], { type: 'application/msword' });
                saveAs(blobDoc, `${filename}.doc`);
                break;
        }
    };

    const handlePrint = () => {
        window.print();
    };


    if (!isMounted) {
        return (
             <div className="flex items-center justify-center h-full">
                <div className="text-muted-foreground">Loading...</div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full" id="printable-area">
            <Card className="flex flex-col flex-grow w-full rounded-none border-0 shadow-none">
                <CardHeader className="text-center p-8">
                    <div className="flex justify-center items-center mb-4">
                        <div className="p-4 bg-accent/10 rounded-full">
                            <Feather className="w-8 h-8 text-accent"/>
                        </div>
                    </div>
                    <CardTitle asChild>
                        <h1 className="font-headline text-4xl font-bold">{pageTitle}</h1>
                    </CardTitle>
                    <CardDescription className="text-lg text-muted-foreground pt-2">{pageDescription}</CardDescription>
                </CardHeader>
                <CardContent className="px-2 sm:px-6 flex-grow flex flex-col">
                    <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
                        <div className="flex gap-2 flex-wrap">
                            <Button variant="outline" onClick={handleUndo} disabled={currentHistoryIndex === 0}><Undo className="mr-2" /> Undo</Button>
                            <Button variant="outline" onClick={handleRedo} disabled={currentHistoryIndex >= history.length - 1}><Redo className="mr-2" /> Redo</Button>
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
                             <Sheet>
                                <SheetTrigger asChild>
                                    <Button variant="outline">
                                        <History className="mr-2"/> Activity
                                    </Button>
                                </SheetTrigger>
                                <SheetContent>
                                    <SheetHeader>
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <SheetTitle>Activity Log</SheetTitle>
                                                <SheetDescription>
                                                    Here is a history of your recent saves.
                                                </SheetDescription>
                                            </div>
                                            <Button variant="destructive" size="sm" onClick={handleClearActivity} disabled={activityLog.length === 0}>
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Clear
                                            </Button>
                                        </div>
                                    </SheetHeader>
                                    <Separator className="my-4" />
                                    <ScrollArea className="h-[calc(100%-80px)]">
                                        <div className="flex flex-col gap-4 pr-6">
                                            {activityLog.length > 0 ? activityLog.map((activity) => (
                                                <div key={activity.timestamp} className="text-sm border-l-2 border-accent pl-3">
                                                    <p className="font-semibold">{new Date(activity.timestamp).toLocaleString()}</p>
                                                    <p className="text-muted-foreground">
                                                        {activity.wordCount} words, {activity.characterCount} characters
                                                    </p>
                                                </div>
                                            )) : (
                                                <p className="text-sm text-muted-foreground text-center py-8">No activity yet. Start typing to see your history.</p>
                                            )}
                                        </div>
                                    </ScrollArea>
                                </SheetContent>
                            </Sheet>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline">
                                        More
                                        <ChevronDown className="ml-2 h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuSub>
                                        <DropdownMenuSubTrigger>
                                            <Download className="mr-2 h-4 w-4" />
                                            <span>Download</span>
                                        </DropdownMenuSubTrigger>
                                        <DropdownMenuSubContent>
                                            <DropdownMenuItem onClick={() => handleDownload('txt')}>TXT</DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => handleDownload('pdf')}>PDF</DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => handleDownload('doc')}>DOC</DropdownMenuItem>
                                        </DropdownMenuSubContent>
                                    </DropdownMenuSub>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={handlePrint}>
                                        <Printer className="mr-2 h-4 w-4" />
                                        <span>Print</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                        <Button variant="destructive" onClick={handleClear}><Trash2 className="mr-2" /> Clear All</Button>
                    </div>
                    <Textarea
                        placeholder="Start typing, pasting, or thinking here..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="flex-grow w-full text-base resize-none p-4 rounded-md border-2 border-dashed border-input focus:border-solid focus:border-accent focus-visible:ring-accent transition-all duration-300 min-h-[400px]"
                        aria-label="Text input area"
                        id="text-content-for-print"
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
