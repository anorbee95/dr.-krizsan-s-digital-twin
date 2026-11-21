import { Link, Outlet, createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { ExternalLink, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { getMyAdminStatus } from "@/lib/admin.functions";
import Logo from "../../../assets/logo.avif";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    const { isAdmin } = await getMyAdminStatus();
    if (!isAdmin) throw redirect({ to: "/" });
  },
  component: AdminLayout,
});

function AdminLayout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-secondary">
      <header className="sticky top-0 z-50 border-b border-primary-foreground/10 bg-primary/95 text-primary-foreground shadow-md backdrop-blur">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-6">
            <Link to="/admin" className="flex items-center gap-2 font-semibold text-accent">
              <img
                src={Logo}
                alt="dr. Krizsán Zoltán ügyvéd"
                className="h-16 w-auto object-contain"
              />
              <span>Admin</span>
            </Link>
            <nav className="flex items-center gap-4" aria-label="Admin navigáció">
              <Link
                to="/admin"
                activeOptions={{ exact: true }}
                className="text-sm text-primary-foreground/75 transition-colors hover:text-accent [&.active]:text-accent"
              >
                Megkeresések
              </Link>
              <Link
                to="/admin/szakcikkek"
                className="text-sm text-primary-foreground/75 transition-colors hover:text-accent [&.active]:text-accent"
              >
                Szakcikkek
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm text-primary-foreground/75 transition-colors hover:text-accent"
            >
              Weboldal <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Button
              size="sm"
              variant="outline"
              className="border-accent bg-transparent text-accent hover:bg-accent hover:text-accent-foreground"
              onClick={signOut}
            >
              <LogOut />
              Kilépés
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10">
        <Outlet />
      </main>
    </div>
  );
}
