import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, BotMessageSquare, Workflow, Telescope, Wrench } from 'lucide-react';

const techStack = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'ShadCN UI',
  'Firebase Genkit',
  'Vercel',
];

export function ProjectDetails() {
  return (
    <section id="details" className="py-16 sm:py-24 bg-zinc-900/50">
      <div className="container max-w-4xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Project Overview
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A deep dive into the architecture, technology, and methodology
            behind BharatVani.
          </p>
        </div>

        <div className="mt-16 space-y-12">
          <Card className="bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Telescope className="mr-3 h-6 w-6 text-primary" />
                Synopsis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-muted-foreground space-y-4">
                 <p>
                  India&apos;s rich cultural tapestry is woven with its linguistic
                  diversity, featuring over 22 scheduled languages and numerous
                  distinct scripts. This diversity, while a national treasure,
                  often presents a &quot;script barrier&quot; for domestic travelers,
                  pilgrims, and language learners who cannot decipher local
                  signboards, public notices, or documents in unfamiliar
                  regions. To address this challenge, we developed{' '}
                  <strong>BharatVani</strong>, an AI-powered web application
                  designed to bridge the gap between Indian scripts instantly.
                </p>
                <p>
                  Unlike traditional apps that offer only translation (the
                  meaning), BharatVani provides a dual output:
                </p>
                <ol className="list-decimal list-inside pl-4">
                  <li>
                    <strong>Translation</strong>: It converts the{' '}
                    <em>meaning</em> of the source text into the user&apos;s
                    chosen script.
                  </li>
                  <li>
                    <strong>Transliteration</strong>: It phonetically converts
                    the <em>sound</em> of the source text into the target
                    script.
                  </li>
                </ol>
                 <p>
                  The system is architected using <strong>Next.js</strong> for a
                  high-performance web interface and{' '}
                  <strong>Firebase Genkit</strong> to orchestrate interactions
                  with <strong>Google&apos;s Gemini AI model</strong>. The Gemini
                  model&apos;s advanced multi-modal capabilities are leveraged to
                  perform Optical Character Recognition (OCR), translation, and
                  transliteration from an uploaded image in a single,
                  efficient, online process.
                </p>
              </div>
            </CardContent>
          </Card>

          <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-xl font-semibold">
                <div className="flex items-center">
                  <Workflow className="mr-3 h-6 w-6 text-primary" />
                  Methodology
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground p-4">
                The project follows a component-based, agile development
                approach. We started by defining the core user story: a user
                needs to understand text from an image in their native script.
                The process involves three main stages:
                <ol className="list-decimal list-inside mt-4 space-y-2">
                  <li>
                    <strong>Image Processing:</strong> The user uploads an
                    image, which is converted into a Base64 data URI on the
                    client-side to ensure efficient and secure transfer.
                  </li>
                  <li>
                    <strong>AI-Powered Analysis:</strong> A server-side Genkit
                    flow sends the image data and target script to the Gemini
                    AI model. The model performs Optical Character Recognition
                    (OCR) to extract text, followed by translation and
                    transliteration based on the user's prompt.
                  </li>
                  <li>
                    <strong>Result Display:</strong> The structured JSON output
                    from the AI is parsed and displayed back to the user in a
                    clear, organized, and interactive interface.
                  </li>
                </ol>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-xl font-semibold">
                <div className="flex items-center">
                  <BotMessageSquare className="mr-3 h-6 w-6 text-primary" />
                  Implementation
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground p-4">
                The application is built on a modern web stack. The front-end is
                developed with Next.js and React, utilizing server components for
                optimal performance. User interactions are managed with React
                hooks (`useState`, `useTransition`) for a responsive experience.
                <br />
                <br />
                The AI logic is encapsulated in a Firebase Genkit flow
                (`translateImageTextFlow`). This flow defines a Zod schema for
                structured input and output, ensuring type safety and
                reliability. The core of the implementation is the prompt
                engineering, which instructs the Gemini model to perform the
                multi-step task of OCR, translation, and transliteration in a
                single call.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-xl font-semibold">
                <div className="flex items-center">
                  <Code className="mr-3 h-6 w-6 text-primary" />
                  Technology Stack
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground p-4">
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
