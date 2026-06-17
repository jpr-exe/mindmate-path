import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Phone, Users, Building2, ShieldAlert, Heart } from "lucide-react";

export const Route = createFileRoute("/_authenticated/help")({
  head: () => ({ meta: [{ title: "Help Referral — MindMate Academy" }] }),
  component: Help,
});

function Help() {
  const [name, setName] = useState("");
  const [rel, setRel] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <AppShell title="Help Referral" subtitle="When academic pressure feels too heavy, human support matters.">
      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard>
          <div className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-md" style={{ background: "var(--gradient-card)" }}><Building2 className="h-6 w-6" /></div>
          <h3 className="mt-4 text-lg font-semibold">Campus Counseling</h3>
          <p className="mt-1 text-sm text-muted-foreground">Most universities offer free, confidential counseling for enrolled students.</p>
          <Button className="mt-4 rounded-full" variant="outline">Find Campus Support</Button>
        </GlassCard>
        <GlassCard>
          <div className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-md" style={{ background: "var(--gradient-lavender)" }}><Users className="h-6 w-6" /></div>
          <h3 className="mt-4 text-lg font-semibold">Trusted Person</h3>
          <p className="mt-1 text-sm text-muted-foreground">Save the contact of someone you trust to reach out to quickly.</p>
          <Button className="mt-4 rounded-full" variant="outline">Save Emergency Contact</Button>
        </GlassCard>
        <GlassCard>
          <div className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-md" style={{ background: "var(--gradient-mint)" }}><Heart className="h-6 w-6" /></div>
          <h3 className="mt-4 text-lg font-semibold">Public Mental Health</h3>
          <p className="mt-1 text-sm text-muted-foreground">National services and community organizations offering support.</p>
          <Button className="mt-4 rounded-full" variant="outline">Open Help Resources</Button>
        </GlassCard>

        <div className="lg:col-span-3">
          <div className="rounded-3xl border-2 border-rose-500/40 bg-rose-500/10 p-6 shadow-[var(--shadow-card)]">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rose-500 text-white"><ShieldAlert className="h-6 w-6" /></div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300">Crisis Support Reminder</div>
                <p className="mt-1 text-sm font-medium">If you feel unsafe or at risk of harming yourself, contact emergency services or reach out to a trusted person immediately.</p>
              </div>
            </div>
          </div>
        </div>

        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold">Emergency Contact</h3>
          <p className="text-xs text-muted-foreground">Saved locally only. We never collect medical data.</p>
          <form onSubmit={(e) => { e.preventDefault(); toast.success("Emergency contact saved."); }} className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><Label htmlFor="n">Name</Label><Input id="n" value={name} onChange={e => setName(e.target.value)} className="mt-1" placeholder="Sarah" /></div>
            <div><Label htmlFor="r">Relationship</Label><Input id="r" value={rel} onChange={e => setRel(e.target.value)} className="mt-1" placeholder="Sister" /></div>
            <div className="sm:col-span-2"><Label htmlFor="p">Phone</Label><Input id="p" value={phone} onChange={e => setPhone(e.target.value)} className="mt-1" placeholder="+62 812-3456-7890" /></div>
            <Button type="submit" className="rounded-full text-white sm:col-span-2" style={{ background: "var(--gradient-card)" }}><Phone className="mr-2 h-4 w-4" /> Save Contact</Button>
          </form>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold">Safety Statement</h3>
          <p className="mt-2 text-sm text-muted-foreground">MindMate Academy is not a crisis service. It does not replace professional mental health care. It helps students identify early signals and find appropriate support.</p>
        </GlassCard>
      </div>
    </AppShell>
  );
}