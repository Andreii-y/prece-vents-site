import { useEffect } from "react";
import { ScrollToTop } from "@/components/ScrollToTop";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Route, Switch, Router as WouterRouter } from "wouter";
import Home from "@/pages/Home";
import PreviousSponsorsPage from "@/pages/PreviousSponsorsPage";
import EventsGalleryPage from "@/pages/EventsGalleryPage";
import PreRegister2027Page from "@/pages/PreRegister2027Page";
import RegisterPage from "@/pages/RegisterPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/previous-sponsors" component={PreviousSponsorsPage} />
        <Route path="/events-gallery" component={EventsGalleryPage} />
        <Route path="/pre-register-2027" component={PreRegister2027Page} />
        <Route path="/register" component={RegisterPage} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

type AppProps = {
  ssrPath?: string;
};

function App({ ssrPath }: AppProps) {
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";

    return () => {
      delete document.documentElement.dataset.hydrated;
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter
          base={import.meta.env.BASE_URL.replace(/\/$/, "")}
          ssrPath={ssrPath}
        >
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
