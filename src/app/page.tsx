
"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Book, FlaskConical, Sigma, Languages, Library } from "lucide-react";

const subjects = [
  { name: "Math", icon: <Sigma className="h-8 w-8" />, href: "/subject/math" },
  { name: "Science", icon: <FlaskConical className="h-8 w-8" />, href: "/subject/science" },
  { name: "History", icon: <Book className="h-8 w-8" />, href: "/subject/history" },
  { name: "Marathi", icon: <Languages className="h-8 w-8" />, href: "/subject/marathi" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-body">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold font-headline">Choose a Subject</h1>
            <p className="text-muted-foreground mt-2">Select a subject to start your study session or browse textbooks.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {subjects.map((subject) => (
            <Link href={subject.href} key={subject.name}>
              <Card className="hover:border-primary transition-colors duration-300 cursor-pointer group">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xl font-headline">{subject.name}</CardTitle>
                  <div className="text-primary group-hover:scale-110 transition-transform">
                    {subject.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Access notes, flashcards, practice tests and more for {subject.name}.
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
            <Link href="/textbooks" key="textbooks">
              <Card className="hover:border-primary transition-colors duration-300 cursor-pointer group h-full">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xl font-headline">Textbooks</CardTitle>
                  <div className="text-primary group-hover:scale-110 transition-transform">
                    <Library className="h-8 w-8" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Browse Maharashtra board textbooks.
                  </p>
                </CardContent>
              </Card>
            </Link>
        </div>
      </main>
    </div>
  );
}
