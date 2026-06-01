'use client';

import { useState, useTransition, useRef, ChangeEvent, DragEvent } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Copy,
  ImageIcon,
  Loader2,
  BookText,
  MessageSquareText,
  UploadCloud,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { processImage } from '@/lib/actions';
import { INDIAN_SCRIPTS } from '@/lib/scripts';
import type { TranslateImageTextOutput } from '@/ai/flows/translate-image-text';
import { Skeleton } from './ui/skeleton';

export function TranslationEngine() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedScript, setSelectedScript] = useState<string>('');
  const [result, setResult] = useState<TranslateImageTextOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!imageFile || !selectedScript) {
      toast({
        title: 'Missing Information',
        description: 'Please upload an image and select a target script.',
        variant: 'destructive',
      });
      return;
    }

    startTransition(async () => {
      const reader = new FileReader();
      reader.readAsDataURL(imageFile);
      reader.onload = async () => {
        const photoDataUri = reader.result as string;
        const formData = new FormData();
        formData.append('photoDataUri', photoDataUri);
        formData.append('targetScript', selectedScript);
        
        const response = await processImage(formData);
        if (response.success) {
          setResult(response.data!);
        } else {
          toast({
            title: 'Processing Failed',
            description: response.error,
            variant: 'destructive',
          });
        }
      };
    });
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: 'Copied to Clipboard',
        description: `${type} has been copied.`,
      });
    });
  };
  
  return (
    <section id="translate" className="py-12 sm:py-20">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
           <div className="inline-block bg-primary/10 p-3 rounded-lg mb-4">
              <Image src="/logo.jpg" alt="BharatVani Logo" width={32} height={32} />
           </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl font-headline">
            Bridge Every Script, Unite Every Voice
          </h1>
          <p className="mt-6 text-lg max-w-2xl mx-auto text-muted-foreground">
            Experience the magic of AI-powered transliteration across India&apos;s rich
            linguistic heritage. Upload any image with text and watch it transform into your
            chosen script.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
           <div className="flex flex-col items-center gap-8">
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`relative flex flex-col justify-center items-center rounded-xl border-2 border-dashed p-6 transition-colors duration-200 cursor-pointer h-64 w-full md:max-w-md ${
                  isDragging
                    ? 'border-primary bg-primary/10'
                    : 'border-input bg-zinc-900/50 hover:border-primary/50'
                }`}
              >
                {previewUrl ? (
                    <Image
                      src={previewUrl}
                      alt="Image preview"
                      fill
                      objectFit="cover"
                      className="rounded-xl"
                    />
                ) : (
                  <div className="text-center">
                    <div className="flex justify-center mb-4">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                         <UploadCloud className="w-8 h-8 text-primary" />
                      </div>
                    </div>
                    <p className="font-semibold text-foreground">Drop your image here</p>
                    <p className="text-sm text-muted-foreground mt-1">or click to browse</p>
                    <input
                      ref={fileInputRef}
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleFileChange}
                    />
                  </div>
                )}
              </div>
              
              <div className="flex flex-col w-full md:max-w-md space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Select Target Script</CardTitle>
                    <CardDescription>
                      Choose the script you want to translate the text into.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="w-full">
                      <Label htmlFor="script-select" className="sr-only">
                        Target Script
                      </Label>
                      <Select
                        value={selectedScript}
                        onValueChange={setSelectedScript}
                        required
                      >
                        <SelectTrigger id="script-select">
                          <SelectValue placeholder="Select a script..." />
                        </SelectTrigger>
                        <SelectContent>
                          {INDIAN_SCRIPTS.map((script) => (
                            <SelectItem key={script} value={script}>
                              {script}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
                 <Button type="submit" size="lg" disabled={isPending} className="w-full">
                    {isPending ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                      <ArrowRight className="mr-2 h-5 w-5" />
                    )}
                    Translate & Transliterate
                  </Button>
              </div>
           </div>
        </form>

        <div className="mt-16">
          {isPending && (
             <div className="space-y-8">
                <Skeleton className="w-full h-24" />
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <Skeleton className="w-full h-48" />
                    <Skeleton className="w-full h-48" />
                </div>
             </div>
          )}
          {result && !isPending && (
            <div className="space-y-8 animate-in fade-in-0 duration-500">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BookText className="mr-2 h-5 w-5" /> Original Text (Detected)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    readOnly
                    value={result.originalText}
                    className="h-24 font-code"
                  />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                        <MessageSquareText className="mr-2 h-5 w-5" /> Meaning
                    </CardTitle>
                    <CardDescription>
                      Translated to {selectedScript}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      readOnly
                      value={result.translatedText}
                      className="h-32 text-lg"
                    />
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        copyToClipboard(result.translatedText, 'Translation')
                      }
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy
                    </Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 0 1 4 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647zM20 12a8 8 0 0 1-8 8v4c6.627 0 12-5.373 12-12h-4zm-2-5.291A7.962 7.962 0 0 1 20 12h4c0-3.042-1.135-5.824-3-7.938l-3 2.647zM12 6a6 6 0 0 0-6 6H0a12 12 0 0 1 12-12v6zm0 12a6 6 0 0 0 6-6h6a12 12 0 0 1-12 12v-6z"></path></svg>
                        Pronunciation
                    </CardTitle>
                    <CardDescription>
                      Transliterated to {selectedScript}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      readOnly
                      value={result.transliteratedText}
                      className="h-32 text-lg"
                    />
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        copyToClipboard(
                          result.transliteratedText,
                          'Transliteration'
                        )
                      }
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
