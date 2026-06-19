import { NotesView } from "@/app/notes/notes-view";

// Notes renders directly at the root path rather than via a server-side
// redirect from "/" to "/notes". A redirect() here is one extra hop that
// occasionally 404s on some Vercel deployment configurations — rendering
// the real page at "/" removes that failure mode entirely. "/notes" still
// exists as its own route below for anyone who links to it directly.
export default function Home() {
  return <NotesView />;
}
