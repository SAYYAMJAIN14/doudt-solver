import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { FileText } from "lucide-react";

type NotesInputProps = {
  value: string;
  onChange: (value: string) => void;
  subject: string;
};

export function NotesInput({ value, onChange, subject }: NotesInputProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <FileText className="h-5 w-5 text-primary" />
          Your {subject} Study Material
        </CardTitle>
        <CardDescription>Paste your notes here to get started.</CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder={`Paste your ${subject.toLowerCase()} class notes, upload a document, or type here...`}
          className="h-96 min-h-[200px] text-base"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </CardContent>
    </Card>
  );
}
