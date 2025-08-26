import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Mail, Phone, Download, ExternalLink, Github, Linkedin, ArrowRight, Sparkles, Building2, Shield, Cloud, MessageSquare, BookText, FileText } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

// ----- Data -----

type Project = {
  id: string;
  title: string;
  company?: string;
  period?: string;
  tagline: string;
  tags: string[];
  metrics: string[];
  challenge: string;
  solution: string;
  impact: string;
  links?: { label: string; href: string }[];
};

const PROJECTS: Project[] = [
  {
    id: "imagescan-search",
    title: "AI Enterprise Search & Document Intelligence (0→1)",
    company: "ImageScan (CogniVision)",
    period: "2022–2025",
    tagline: "Modular, AI‑first search turning content chaos into clarity.",
    tags: ["Enterprise Search", "AI/LLM", "Azure", "Privacy‑First"],
    metrics: ["5× valuation growth", "10× faster retrieval", "$5M annual savings"],
    challenge:
      "Legacy platform lacked semantic discovery, throttling adoption in regulated BFSI/Healthcare.",
    solution:
      "Shipped two 0→1 AI SaaS products: RAG‑powered semantic search, policy‑aware retrieval, and Azure Cognitive Services automation.",
    impact:
      "Increased MAU and enterprise confidence; drove 5× valuation growth in ~30 months and 25% productivity gains across operations.",
    links: [
      { label: "Patent (US20250068638A1)", href: "#" },
      { label: "Case Study", href: "#" },
    ],
  },
  {
    id: "greendot-ccaas",
    title: "CCaaS Cloud Modernization (AWS Connect + Twilio)",
    company: "Green Dot Corporation",
    period: "2016–2022",
    tagline: "Resilient customer interaction at financial‑services scale.",
    tags: ["CCaaS", "Contact Center", "Twilio", "AWS Connect", "CX"],
    metrics: ["99.99% uptime", "$12.5M savings", "−35% call drops"],
    challenge:
      "Monolithic telephony created outages during surges and slowed partner onboarding.",
    solution:
      "Re‑architected to cloud CCaaS with micro frontends, serverless IVR functions, and observability; shipped white‑label onboarding.",
    impact:
      "Supported 12M+ users; onboarding 67% faster for flagship partners; exec visibility via real‑time CX telemetry dashboards.",
  },
  {
    id: "bots-automation",
    title: "NLP Bots for Voice & Chat",
    company: "Green Dot Corporation",
    period: "2019–2022",
    tagline: "Automation that respects context — not just keywords.",
    tags: ["NLP", "Bots", "Automation", "CX"],
    metrics: ["90% inquiries automated", "$4M annual savings", "4.7/5 CSAT"],
    challenge:
      "High agent load and long resolution times for repetitive intents.",
    solution:
      "Dialog orchestration with contextual prompts, knowledge‑graph hints, and secure handoff to agents.",
    impact:
      "Reduced headcount needs by ~30%, while improving consistency and CSAT.",
  },
  {
    id: "ciam-zero-trust",
    title: "CIAM + Zero‑Trust Authentication",
    company: "Green Dot Corporation",
    period: "2018–2021",
    tagline: "Security that accelerates, not blocks, experience.",
    tags: ["Identity", "Security", "CIAM", "MFA", "SSO"],
    metrics: ["45% fraud reduction", "$2.1M saved/yr", "99.99% uptime"],
    challenge:
      "Fragmented identity across tools and channels increased risk and friction.",
    solution:
      "Omnichannel MFA (Tru.ID) + AD SSO; secure logging with PCI/PII redaction; zero‑trust guardrails.",
    impact:
      "Material fraud reduction and brand trust lift; platform reliability maintained for 1,500+ agents.",
  },
  {
    id: "cms-promptlib",
    title: "Composable CMS + Prompt Library Integration",
    company: "ImageScan / Green Dot",
    period: "2019–2025",
    tagline: "Content that speaks the user’s language, programmatically.",
    tags: ["CMS", "Content", "Prompt Engineering", "Salesforce"],
    metrics: ["30% agent productivity", "Consistent CX", "Faster GTM"],
    challenge:
      "Static content pipelines couldn’t reflect real‑time intents and product states.",
    solution:
      "Prompt template engine (Liquid) with CMS metadata; policy‑aware injections; guardrailed LLM responses.",
    impact:
      "Higher first‑time resolution and consistent brand voice across channels.",
  },
  {
    id: "biogen-hipaa",
    title: "HIPAA‑Compliant Speech Analytics & Routing",
    company: "Biogen Idec (via Cognizant)",
    period: "2010–2015",
    tagline: "Patient‑critical reliability with intelligent triage.",
    tags: ["Healthcare", "HIPAA", "Speech Analytics", "Routing"],
    metrics: ["99.99% SLA", "FCR 78% → 93%", "$1.2M savings/yr"],
    challenge:
      "Escalations and delays in patient support increased risk.",
    solution:
      "Integrated IVR+CRM, real‑time NLP routing, and disaster‑recovery playbooks.",
    impact:
      "Meaningful reduction in escalations; measurable operational savings; global continuity readiness.",
  },
];

const TAGS = [
  "All",
  "Enterprise Search",
  "CCaaS",
  "CMS",
  "Identity",
  "AI/LLM",
  "Security",
  "Cloud",
  "CX",
  "Healthcare",
];

const BRAND = {
  primary: "#0B2F6B", // Royal blue
  accent: "#DAA520", // Gold
};

// ----- Helpers -----
const classNames = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

// ----- UI -----

function MetricCard({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <Card className="shadow-sm border-muted/40">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="rounded-2xl p-3 bg-primary/10 text-primary"><Icon size={22} /></div>
        <div>
          <div className="text-2xl font-semibold leading-none">{value}</div>
          <div className="text-muted-foreground text-sm">{label}</div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Card className="group h-full shadow-sm hover:shadow-md transition-shadow border-muted/40">
        <CardHeader>
          <CardTitle className="text-lg flex items-start gap-2">
            <Sparkles className="mt-1 text-primary" size={18} /> {p.title}
          </CardTitle>
          <CardDescription className="flex items-center gap-2">
            <Building2 size={16} /> {p.company} • {p.period}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-sm mb-3">{p.tagline}</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {p.tags.map(t => (
              <Badge key={t} variant="secondary" className="rounded-full">{t}</Badge>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2 text-[13px]">
            {p.metrics.map(m => (
              <div key={m} className="rounded-md bg-muted px-2 py-1 text-center">{m}</div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="justify-between">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="default" className="gap-1">View case <ArrowRight size={16} /></Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{p.title}</DialogTitle>
                <DialogDescription className="flex items-center gap-2">
                  <Building2 size={16} /> {p.company} • {p.period}
                </DialogDescription>
              </DialogHeader>
              <Separator />
              <div className="space-y-3 text-sm">
                <div>
                  <h4 className="font-semibold">Challenge</h4>
                  <p className="text-muted-foreground">{p.challenge}</p>
                </div>
                <div>
                  <h4 className="font-semibold">Solution</h4>
                  <p className="text-muted-foreground">{p.solution}</p>
                </div>
                <div>
                  <h4 className="font-semibold">Impact</h4>
                  <p className="text-muted-foreground">{p.impact}</p>
                </div>
                {!!p.links?.length && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {p.links.map(l => (
                      <Button key={l.label} variant="outline" size="sm" asChild>
                        <a href={l.href} target="_blank" rel="noreferrer"><ExternalLink className="mr-1" size={14} />{l.label}</a>
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
          <div className="text-xs text-muted-foreground">{p.tags.slice(0,2).join(" • ")}</div>
        </CardFooter>
      </Card>
    </>
  );
}

export default function PortfolioSite() {
  const [activeTag, setActiveTag] = useState<string>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return PROJECTS.filter(p => {
      const tagOK = activeTag === "All" || p.tags.some(t => t.toLowerCase().includes(activeTag.toLowerCase()));
      const text = (p.title + p.company + p.tagline + p.tags.join(" ")).toLowerCase();
      const qok = !q || text.includes(q.toLowerCase());
      return tagOK && qok;
    });
  }, [activeTag, q]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ background: `radial-gradient(800px 400px at 10% 0%, ${BRAND.accent}, transparent), radial-gradient(800px 400px at 90% 0%, ${BRAND.primary}, transparent)` }} />
        <div className="container mx-auto px-6 py-16">
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl md:text-5xl font-bold tracking-tight">
            Vignesh Gurumurthy
          </motion.h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl">
            Platforms that save millions, serve millions, and scale with clarity.
          </p>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            <MetricCard icon={FileText} label="Business Impact" value="$225M+" />
            <MetricCard icon={MessageSquare} label="Users Served" value="12M+" />
            <MetricCard icon={Sparkles} label="Valuation Growth" value="5×" />
            <MetricCard icon={BookText} label="Patent" value="1 (pending)" />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="default" className="gap-2">
              <a href="#projects"><Sparkles size={16} /> Explore Projects</a>
            </Button>
            <Button variant="outline" className="gap-2" asChild>
              <a href="#contact"><Mail size={16} /> Contact</a>
            </Button>
            <Button variant="ghost" className="gap-2" asChild>
              <a href="#resume"><Download size={16} /> Resume</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h2 className="text-2xl font-semibold">Featured Projects</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects, tech, tags…" className="pl-8 w-64" />
            </div>
            <Filter size={18} className="text-muted-foreground" />
          </div>
        </div>

        <Tabs value={activeTag} onValueChange={setActiveTag as any} className="mt-4">
          <TabsList className="flex overflow-x-auto">
            {TAGS.map(t => (
              <TabsTrigger key={t} value={t} className="whitespace-nowrap">{t}</TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={activeTag} className="mt-6">
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <ProjectCard p={p} />
                </motion.div>
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="text-sm text-muted-foreground mt-8">No projects match your filters. Try a different tag or clear the search.</p>
            )}
          </TabsContent>
        </Tabs>
      </section>

      {/* Experience / Narrative */}
      <section id="experience" className="bg-muted/30 py-12">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-semibold">Experience — Narrative Snapshot</h2>
          <p className="mt-2 text-muted-foreground max-w-3xl">
            I partner with founders and executives to turn legacy platforms into AI‑first, enterprise‑ready products.
            I’ve led cross‑functional teams across product, engineering, design, data science, and compliance —
            coordinating onshore/offshore squads to hit 98% on‑time delivery. My bias is for measurable outcomes:
            save millions, serve millions, and unlock millions in growth.
          </p>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">ImageScan (CogniVision)</CardTitle>
                <CardDescription>Senior Director, Product Management • 2022–2025</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>Launched two 0→1 AI SaaS products; drove 5× valuation growth.</p>
                <p>Built privacy‑first search on Azure; 10× faster retrieval; $5M/yr saved.</p>
                <p>Represented at KMWorld; positioned brand as category innovator.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Green Dot Corporation</CardTitle>
                <CardDescription>Lead PM / Lead Engineer • 2016–2022</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>CCaaS migration (AWS Connect + Twilio): 99.99% uptime; $12.5M saved.</p>
                <p>NLP bots: 90% automation, $4M saved annually, 4.7/5 CSAT.</p>
                <p>CIAM + MFA: 45% fraud reduction, $2.1M saved; secure logging/PII redaction.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Biogen Idec (via Cognizant)</CardTitle>
                <CardDescription>Implementation Consultant • 2010–2015</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>HIPAA‑compliant platforms with speech analytics & NLP routing.</p>
                <p>FCR improved from 78% → 93%; $1.2M annual savings; global DR readiness.</p>
                <p>Partnered with global infra teams; executed Oracle → AWS migrations.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About & Contact */}
      <section id="resume" className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold">About</h2>
            <p className="mt-2 text-muted-foreground">
              Patent‑pending inventor in enterprise search with a pragmatic approach to GenAI in regulated environments.
              I focus on when to ship an API, when to ship AI, and when to fix the process. That clarity — plus cross‑functional
              leadership across onshore/offshore teams — is how I deliver zero‑day time‑to‑value and platform resilience.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Product Strategy", "Enterprise Search", "CCaaS", "CMS", "Identity/Security",
                "Cloud‑Native", "OKRs", "Stakeholder Alignment", "Onshore/Offshore Leadership",
              ].map((s) => (
                <Badge key={s} variant="secondary" className="rounded-full">{s}</Badge>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button variant="default" className="gap-2" asChild>
                <a href="#projects"><Sparkles size={16} /> See the work</a>
              </Button>
              <Button variant="outline" className="gap-2" asChild>
                <a href="#contact"><ArrowRight size={16} /> Start a conversation</a>
              </Button>
            </div>
          </div>
          <div id="contact" className="md:col-span-1">
            <h2 className="text-2xl font-semibold">Contact</h2>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex items-center gap-2"><Mail size={16} /> <a href="mailto:vigsgurumurthy@gmail.com" className="underline">vigsgurumurthy@gmail.com</a></div>
              <div className="flex items-center gap-2"><Phone size={16} /> <span>+1 (626) 662‑4739</span></div>
              <div className="flex items-center gap-2"><Linkedin size={16} /> <a href="#" className="underline">LinkedIn</a></div>
              <div className="flex items-center gap-2"><Github size={16} /> <a href="#" className="underline">GitHub</a></div>
            </div>
            <Card className="mt-6 border-primary/20">
              <CardHeader>
                <CardTitle className="text-base">Executive Bio (1‑pager)</CardTitle>
                <CardDescription>Download the PDF one‑pager.</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="outline" className="gap-2" asChild>
                  <a href="#"><Download size={16} /> Download</a>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="container mx-auto px-6 py-6 text-sm text-muted-foreground flex flex-wrap items-center justify-between">
          <div>© {new Date().getFullYear()} Vignesh Gurumurthy • Built with clarity.</div>
          <div className="flex items-center gap-3">
            <Badge className="bg-[--brand]" style={{ background: BRAND.primary, color: "white" }}>Royal Blue</Badge>
            <Badge variant="outline" style={{ borderColor: BRAND.accent, color: BRAND.accent }}>Gold</Badge>
          </div>
        </div>
      </footer>
    </div>
  );
}
