import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    // Check if we are running in local demo bypass mode
    if (typeof window !== "undefined") {
      const demoUserStr = localStorage.getItem("demo_user");
      if (demoUserStr) {
        try {
          const user = JSON.parse(demoUserStr);
          return { user };
        } catch (e) {
          localStorage.removeItem("demo_user");
        }
      }
    }

    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) {
      throw redirect({ to: "/auth" });
    }
    return { user: data.user };
  },
  component: () => <Outlet />,
});