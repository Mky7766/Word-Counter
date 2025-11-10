import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Persistent Word Counter',
  description: 'Learn about the Persistent Word Counter tool, its features, and its creator. Our mission is to provide a simple, reliable, and feature-rich tool for writers.',
  keywords: 'about word counter, word counter features, online text editor, Mukesh Kumar Yogi',
};

const features = [
  "Automatic Saving: Your text is saved in your browser as you type.",
  "Word & Character Count: Get instant and accurate statistics.",
  "Case Transformation: Easily switch between uppercase, lowercase, sentence case, and title case.",
  "Undo/Redo: Never lose your changes with multi-level undo and redo.",
  "Activity Log: Track your writing progress and saves over time.",
  "Multi-language Support: Now with a dedicated counter for Hindi.",
  "Download Options: Export your text as TXT, PDF, or DOC files.",
  "Print Functionality: Directly print your work from the browser.",
  "Clear & Simple UI: A clean, distraction-free writing environment."
];

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">About Persistent Word Counter</h1>
        <p className="text-lg text-muted-foreground">The story behind the tool you love.</p>
      </header>

      <div className="space-y-12">
        <Card>
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              In a world full of complex and bloated software, our mission is to provide a simple, fast, and reliable tool for writers, students, and professionals. We believe that a word counter should do its job perfectly without getting in your way. That's why we created Persistent Word Counter: a free online tool that not only counts words and characters but also automatically saves your work, ensuring you never lose your progress.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Features</CardTitle>
            <CardDescription>Everything you need, and nothing you don't.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Meet the Founder</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="w-24 h-24">
              <AvatarImage src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_BXmz0vq7Ke0_UTIVGnKxrlFUXzOU9jyv-EDwrtzR8Ib06sqbdm6D3BQMjOv4LHWhDjSi1G_9ELzDPOpGjm3U2GRNnRLc9-m4Sa_I-ByjJkXpuSHnaVwEWKCWRAS1vSdigM4mnvaEJttvytp-Anlb2-bndXVuhsTEXS3k94F-47EgnQVggQMtk_PYmmyB/s320/Mukesh%20Kumar%20Yogi.jpg" alt="Mukesh Kumar Yogi" />
              <AvatarFallback>MK</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-xl font-semibold">Mukesh Kumar Yogi</h3>
              <p className="text-muted-foreground mt-2 leading-relaxed">
                Mukesh created this tool out of a personal need for a straightforward, auto-saving word counter. As a developer and writer, he wanted a place to quickly jot down thoughts and track writing tasks without the fear of losing data or dealing with complicated software. This project is a testament to his passion for building useful and accessible web applications.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
