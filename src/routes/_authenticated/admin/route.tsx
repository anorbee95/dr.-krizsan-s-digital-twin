import { Link, Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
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
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <span className="font-semibold text-accent">Admin</span>
            <Link
              to="/admin"
              activeOptions={{ exact: true }}
              className="text-sm [&.active]:text-accent"
            >
              Megkeresések
            </Link>
            <Link to="/admin/szakcikkek" className="text-sm [&.active]:text-accent">
              Szakcikkek
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm text-primary-foreground/80 hover:underline">
              Weboldal
            </Link>
            <Button size="sm" variant="outline" onClick={signOut}>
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
