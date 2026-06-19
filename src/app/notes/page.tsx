import { Suspense } from "react";
import { NotesView } from "@/app/notes/notes-view";

// NotesView uses useSearchParams() to read an optional ?domain= filter
// (set when arriving from the home page's domain shortcuts). Next.js
// requires a Suspense boundary around any component using that hook so
// the page can still be statically generated.
export default function NotesPage() {
  return (
    <Suspense fallback={null}>
      <NotesView />
    </Suspense>
  );
}
