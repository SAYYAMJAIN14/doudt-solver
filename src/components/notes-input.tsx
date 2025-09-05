import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { FileText } from "lucide-react";

type NotesInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function NotesInput({ value, onChange }: NotesInputProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <FileText className="h-5 w-5 text-primary" />
          Your Study Material
        </CardTitle>
        <CardDescription>Paste your notes here to get started.</CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="Paste your class notes, upload a document, or type here..."
          className="h-96 min-h-[200px] text-base"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </CardContent>
    </Card>
  );
}
