import { HomeView } from "@/app/home/home-view";

// HomeView renders directly at the root path rather than via a server-side
// redirect to another route. A redirect() here is one extra hop that can
// occasionally 404 on some Vercel deployment/cache configurations —
// rendering the real page at "/" removes that failure mode entirely.
export default function Home() {
  return <HomeView />;
}
