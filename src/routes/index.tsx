import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Search, MapPin, GraduationCap, Phone, Mail, Briefcase, Filter,
  CheckCircle2, Clock, XCircle, ExternalLink, Building2, Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JobsIn2026 — India's unified job & application tracker" },
      { name: "description", content: "Search Govt, IT, Sales, Police and more jobs across India. Filter, apply, and track every application in one beautiful portal." },
    ],
  }),
  component: HomePage,
});

type Sector = "Government" | "IT & Services" | "Sales & Marketing" | "Police & Defence" | "Banking" | "Manufacturing";
type Experience = "Fresher" | "1-3 Years" | "3-5 Years" | "5+ Years";

interface Job {
  id: string;
  title: string;
  company: string;
  shortCode: string;
  sector: Sector;
  location: string;
  qualification: string;
  experience: Experience;
  yearOfPassing: number;
  salary: string;
  salaryNote: string;
  hrName: string;
  hrPhone: string;
  hrEmail: string;
  applyUrl: string;
  postedDays: number;
}

const JOBS: Job[] = [
  { id: "j1", title: "Assistant Commandant (Group A)", company: "Union Public Service Commission", shortCode: "UPSC", sector: "Government", location: "Pan India", qualification: "Graduate (any stream)", experience: "Fresher", yearOfPassing: 2025, salary: "₹56,100 – ₹1,77,500", salaryNote: "Monthly P.M.", hrName: "Recruitment Cell", hrPhone: "+91 11 2338 5271", hrEmail: "recruitment@upsc.gov.in", applyUrl: "https://upsc.gov.in/", postedDays: 2 },
  { id: "j2", title: "Systems Engineer – Batch of 2026", company: "Infosys Limited", shortCode: "INF", sector: "IT & Services", location: "Mysuru / Pune", qualification: "B.E. / B.Tech / M.E.", experience: "Fresher", yearOfPassing: 2026, salary: "₹4,25,000", salaryNote: "Annual CTC", hrName: "Talent Acquisition", hrPhone: "+91 80 2852 0261", hrEmail: "careers@infosys.com", applyUrl: "https://www.infosys.com/careers/", postedDays: 1 },
  { id: "j3", title: "Retail Sales Executive (B2B)", company: "Asian Paints", shortCode: "APL", sector: "Sales & Marketing", location: "Mumbai / Ahmedabad", qualification: "MBA (Marketing)", experience: "1-3 Years", yearOfPassing: 2023, salary: "₹5,50,000 + Inc", salaryNote: "Total Package", hrName: "S. Verma", hrPhone: "+91 22 6218 1000", hrEmail: "hr.sales@asianpaints.com", applyUrl: "https://www.asianpaints.com/careers", postedDays: 4 },
  { id: "j4", title: "Police Constable (Civil)", company: "Telangana State Police", shortCode: "TSP", sector: "Police & Defence", location: "Hyderabad, Telangana", qualification: "12th Pass (Intermediate)", experience: "Fresher", yearOfPassing: 2025, salary: "₹26,600 – ₹81,010", salaryNote: "Monthly P.M.", hrName: "Recruitment Board", hrPhone: "+91 40 2329 0539", hrEmail: "tsrb@tspolice.gov.in", applyUrl: "https://tslprb.in/", postedDays: 6 },
  { id: "j5", title: "Probationary Officer (PO)", company: "State Bank of India", shortCode: "SBI", sector: "Banking", location: "Pan India", qualification: "Graduate (any stream)", experience: "Fresher", yearOfPassing: 2025, salary: "₹41,960 – ₹63,840", salaryNote: "Monthly Basic", hrName: "CRPD, SBI", hrPhone: "+91 22 2274 1989", hrEmail: "crpd@sbi.co.in", applyUrl: "https://bank.sbi/careers", postedDays: 3 },
  { id: "j6", title: "Software Engineer II – Cloud", company: "Tata Consultancy Services", shortCode: "TCS", sector: "IT & Services", location: "Bengaluru / Hybrid", qualification: "B.E. / B.Tech / MCA", experience: "3-5 Years", yearOfPassing: 2021, salary: "₹12,00,000 – ₹18,00,000", salaryNote: "Annual CTC", hrName: "A. Mehta", hrPhone: "+91 22 6778 9999", hrEmail: "careers@tcs.com", applyUrl: "https://www.tcs.com/careers", postedDays: 1 },
  { id: "j7", title: "Area Sales Manager – FMCG", company: "Hindustan Unilever", shortCode: "HUL", sector: "Sales & Marketing", location: "Delhi NCR", qualification: "Graduate + 4y exp", experience: "5+ Years", yearOfPassing: 2018, salary: "₹14,00,000 + Variable", salaryNote: "Annual CTC", hrName: "Priya Nair", hrPhone: "+91 22 5043 3000", hrEmail: "careers.in@unilever.com", applyUrl: "https://www.hul.co.in/careers/", postedDays: 5 },
  { id: "j8", title: "Sub-Inspector (Technical)", company: "Delhi Police", shortCode: "DP", sector: "Police & Defence", location: "New Delhi", qualification: "Graduate (Engineering)", experience: "Fresher", yearOfPassing: 2024, salary: "₹35,400 – ₹1,12,400", salaryNote: "Monthly P.M.", hrName: "SSC Recruitment", hrPhone: "+91 11 2469 0240", hrEmail: "rectt@delhipolice.gov.in", applyUrl: "https://www.delhipolice.gov.in/recruitment", postedDays: 7 },
];

type AppStatus = "Applied" | "Under Review" | "Interview" | "Offer" | "Rejected";

interface Application {
  jobId: string;
  status: AppStatus;
  appliedAgo: string;
}

const STATUS_STEPS: AppStatus[] = ["Applied", "Under Review", "Interview", "Offer"];

function HomePage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [selectedSectors, setSelectedSectors] = useState<Sector[]>([]);
  const [experience, setExperience] = useState<Experience | "Any">("Any");
  const [yearFilter, setYearFilter] = useState<string>("Any");
  const [freshersOnly, setFreshersOnly] = useState(false);
  const [company, setCompany] = useState("");
  const [applications, setApplications] = useState<Application[]>([
    { jobId: "j2", status: "Interview", appliedAgo: "3d ago" },
    { jobId: "j5", status: "Under Review", appliedAgo: "1d ago" },
  ]);

  const allSectors: Sector[] = ["Government", "IT & Services", "Sales & Marketing", "Police & Defence", "Banking", "Manufacturing"];

  const toggleSector = (s: Sector) =>
    setSelectedSectors((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const filteredJobs = useMemo(() => {
    return JOBS.filter((j) => {
      if (search && !`${j.title} ${j.company} ${j.sector}`.toLowerCase().includes(search.toLowerCase())) return false;
      if (location && !j.location.toLowerCase().includes(location.toLowerCase())) return false;
      if (company && !j.company.toLowerCase().includes(company.toLowerCase())) return false;
      if (selectedSectors.length && !selectedSectors.includes(j.sector)) return false;
      if (experience !== "Any" && j.experience !== experience) return false;
      if (freshersOnly && j.experience !== "Fresher") return false;
      if (yearFilter !== "Any" && String(j.yearOfPassing) !== yearFilter) return false;
      return true;
    });
  }, [search, location, company, selectedSectors, experience, freshersOnly, yearFilter]);

  const handleApply = (job: Job) => {
    if (!applications.find((a) => a.jobId === job.id)) {
      setApplications((prev) => [{ jobId: job.id, status: "Applied", appliedAgo: "just now" }, ...prev]);
    }
    window.open(job.applyUrl, "_blank", "noopener,noreferrer");
  };

  const isApplied = (id: string) => applications.some((a) => a.jobId === id);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="font-display text-3xl tracking-wide text-primary">JOBSIN2026</span>
          <div className="hidden md:flex gap-6 text-sm font-medium uppercase tracking-wider">
            <a href="#feed" className="text-foreground">Find Work</a>
            <a href="#tracker" className="text-muted-foreground hover:text-primary transition-colors">Track Apps</a>
            <a href="#upskill" className="text-muted-foreground hover:text-primary transition-colors">Upskill</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono uppercase text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" /> {applications.length} live
          </div>
          <div className="size-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">AR</div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero */}
        <section className="animate-entry mb-16">
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.9] mb-8 text-balance uppercase">
            The next chapter of <span className="text-primary">Bharat's</span> workforce
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground mb-8">
            One portal for every Indian job seeker. Search Govt, IT, Sales, Police and more — filter the way that fits you, apply directly, and track every application like an order.
          </p>
          <div className="flex flex-col md:flex-row gap-2 p-2 bg-card ring-1 ring-black/5 rounded-2xl shadow-xl shadow-black/5">
            <div className="flex-1 flex items-center gap-3 px-4">
              <Search className="size-5 text-muted-foreground shrink-0" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Job title, skill, or company..."
                className="w-full bg-transparent outline-none py-4 text-lg"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 md:border-l border-border">
              <MapPin className="size-5 text-muted-foreground shrink-0" />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                type="text"
                placeholder="City (e.g. Bengaluru, Pune)"
                className="w-full bg-transparent outline-none py-4 text-lg"
              />
            </div>
            <button className="bg-foreground text-background px-10 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-primary transition-colors cursor-pointer">
              Search
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-6">
            <span className="text-xs font-mono uppercase text-muted-foreground py-1 pr-3">Trending:</span>
            {["UPSC", "React Developer", "Police Constable", "Sales Executive", "SBI PO"].map((t) => (
              <button
                key={t}
                onClick={() => setSearch(t)}
                className="px-3 py-1 rounded-full border border-border text-xs font-medium hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                {t}
              </button>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3 space-y-8 animate-entry [animation-delay:100ms]">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <Filter className="size-3" /> Career Filters
              </h3>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-bold block uppercase">Sector</label>
                  <div className="flex flex-col gap-2">
                    {allSectors.map((s) => (
                      <label key={s} className="flex items-center gap-2 text-sm cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedSectors.includes(s)}
                          onChange={() => toggleSector(s)}
                          className="accent-primary size-4"
                        />
                        {s}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold block uppercase">Batch / Year</label>
                  <select
                    value={yearFilter}
                    onChange={(e) => setYearFilter(e.target.value)}
                    className="w-full p-3 bg-card border border-border rounded-lg text-sm"
                  >
                    <option value="Any">Any year</option>
                    <option value="2026">2026 Graduating</option>
                    <option value="2025">2025 Graduate</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2021">2021 & older</option>
                    <option value="2018">2018 & older</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold block uppercase">Experience</label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value as Experience | "Any")}
                    className="w-full p-3 bg-card border border-border rounded-lg text-sm"
                  >
                    <option>Any</option>
                    <option>Fresher</option>
                    <option>1-3 Years</option>
                    <option>3-5 Years</option>
                    <option>5+ Years</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold block uppercase">Company</label>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. TCS, Infosys"
                    className="w-full p-3 bg-card border border-border rounded-lg text-sm"
                  />
                </div>

                <button
                  onClick={() => setFreshersOnly((v) => !v)}
                  className="w-full pt-4 border-t border-border flex items-center justify-between cursor-pointer"
                >
                  <span className="text-sm font-bold uppercase">Freshers Only</span>
                  <div className={`w-10 h-5 rounded-full relative transition-colors ${freshersOnly ? "bg-primary" : "bg-border"}`}>
                    <div className={`absolute top-1 size-3 bg-white rounded-full transition-all ${freshersOnly ? "right-1" : "left-1"}`} />
                  </div>
                </button>
              </div>
            </div>

            {/* Live Tracker */}
            <div id="tracker" className="p-6 bg-foreground text-background rounded-2xl">
              <h3 className="font-display text-2xl mb-4 tracking-tight">Live Tracker</h3>
              <div className="space-y-4">
                {applications.length === 0 && (
                  <p className="text-xs opacity-60">Apply to a job to start tracking it here.</p>
                )}
                {applications.map((app) => {
                  const job = JOBS.find((j) => j.id === app.jobId);
                  if (!job) return null;
                  const stepIdx = STATUS_STEPS.indexOf(app.status);
                  const pct = app.status === "Rejected" ? 100 : ((stepIdx + 1) / STATUS_STEPS.length) * 100;
                  const isRejected = app.status === "Rejected";
                  return (
                    <div key={app.jobId} className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono opacity-70 gap-2">
                        <span className="truncate uppercase">{job.shortCode} / {job.title.slice(0, 16)}</span>
                        <span className={isRejected ? "text-red-400" : "text-primary"}>{app.status.toUpperCase()}</span>
                      </div>
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={isRejected ? "h-full bg-red-500" : "h-full bg-primary"}
                          style={{ width: `${pct}%`, animation: "progressFill 1s ease-out forwards", ["--final-width" as string]: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <button className="w-full mt-6 py-2 border border-white/20 rounded-lg text-xs font-bold uppercase hover:bg-white hover:text-foreground transition-colors cursor-pointer">
                Full Dashboard
              </button>
            </div>
          </aside>

          {/* Job Feed */}
          <div id="feed" className="lg:col-span-9 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs uppercase text-muted-foreground">
                Showing {filteredJobs.length} of {JOBS.length} openings
              </span>
              <span className="text-xs font-bold">Sort by: Latest</span>
            </div>

            {filteredJobs.length === 0 && (
              <div className="bg-card border border-border p-12 rounded-3xl text-center">
                <p className="font-display text-3xl mb-2">No matches</p>
                <p className="text-sm text-muted-foreground">Try clearing some filters to see more roles.</p>
              </div>
            )}

            {filteredJobs.map((job, i) => {
              const applied = isApplied(job.id);
              return (
                <article
                  key={job.id}
                  className="animate-entry group bg-card border border-border p-6 md:p-8 rounded-3xl hover:ring-2 hover:ring-primary/20 transition-all flex flex-col md:flex-row gap-6 md:gap-8"
                  style={{ animationDelay: `${200 + i * 80}ms` }}
                >
                  <div className="size-16 shrink-0 bg-stone-100 rounded-2xl flex items-center justify-center border border-black/5 font-display text-2xl text-muted-foreground">
                    {job.shortCode}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap gap-2 mb-2">
                          <span className="inline-block px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase">
                            {job.sector}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-foreground/5 text-[10px] font-mono uppercase text-muted-foreground">
                            <Building2 className="size-3" /> {job.company}
                          </span>
                          <span className="text-[10px] font-mono uppercase text-muted-foreground py-0.5">
                            • {job.postedDays}d ago
                          </span>
                        </div>
                        <h2 className="text-xl md:text-2xl font-extrabold uppercase leading-tight">{job.title}</h2>
                      </div>
                      <div className="text-left md:text-right shrink-0">
                        <div className="font-mono text-base md:text-lg font-bold">{job.salary}</div>
                        <div className="text-[10px] font-mono text-muted-foreground uppercase">{job.salaryNote}</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5"><MapPin className="size-4" /> {job.location}</span>
                      <span className="flex items-center gap-1.5"><GraduationCap className="size-4" /> {job.qualification}</span>
                      <span className="flex items-center gap-1.5"><Briefcase className="size-4" /> {job.experience} · Class of {job.yearOfPassing}</span>
                    </div>

                    <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                        <span className="font-mono uppercase text-muted-foreground">HR · {job.hrName}</span>
                        <a href={`tel:${job.hrPhone}`} className="flex items-center gap-1 text-accent font-bold hover:underline">
                          <Phone className="size-3.5" /> {job.hrPhone}
                        </a>
                        <a href={`mailto:${job.hrEmail}`} className="flex items-center gap-1 text-accent font-bold hover:underline">
                          <Mail className="size-3.5" /> {job.hrEmail}
                        </a>
                      </div>
                      <button
                        onClick={() => handleApply(job)}
                        className={`px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                          applied
                            ? "bg-accent text-accent-foreground"
                            : "bg-foreground text-background hover:bg-primary"
                        }`}
                      >
                        {applied ? (<><CheckCircle2 className="size-4" /> Applied · Tracking</>) : (<>Apply Now <ExternalLink className="size-3.5" /></>)}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Application Status board */}
        <section className="mt-24 animate-entry">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">My Applications</p>
              <h2 className="font-display text-5xl md:text-6xl uppercase leading-none">
                Track every <span className="text-primary">placement</span> like an order
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {applications.length === 0 && (
              <div className="md:col-span-2 bg-card border border-border p-12 rounded-3xl text-center">
                <p className="text-muted-foreground">No applications yet. Hit “Apply Now” on any job to start tracking.</p>
              </div>
            )}
            {applications.map((app) => {
              const job = JOBS.find((j) => j.id === app.jobId);
              if (!job) return null;
              const isRejected = app.status === "Rejected";
              const stepIdx = STATUS_STEPS.indexOf(app.status);
              return (
                <div key={app.jobId} className="bg-card border border-border p-6 rounded-3xl">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase text-muted-foreground">{job.company}</p>
                      <h3 className="font-extrabold uppercase text-lg leading-tight">{job.title}</h3>
                    </div>
                    <span className="text-[10px] font-mono uppercase text-muted-foreground">{app.appliedAgo}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {STATUS_STEPS.map((step, i) => {
                      const done = !isRejected && i <= stepIdx;
                      return (
                        <div key={step} className="flex-1">
                          <div className={`h-1.5 rounded-full ${done ? "bg-primary" : "bg-border"}`} />
                          <div className="mt-2 flex items-center gap-1 text-[10px] font-mono uppercase">
                            {done ? <CheckCircle2 className="size-3 text-primary" /> : <Clock className="size-3 text-muted-foreground" />}
                            <span className={done ? "text-foreground" : "text-muted-foreground"}>{step}</span>
                          </div>
                        </div>
                      );
                    })}
                    {isRejected && (
                      <div className="flex-1">
                        <div className="h-1.5 rounded-full bg-red-500" />
                        <div className="mt-2 flex items-center gap-1 text-[10px] font-mono uppercase text-red-600">
                          <XCircle className="size-3" /> Rejected
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border text-xs flex flex-wrap gap-x-4 gap-y-1">
                    <span className="font-mono uppercase text-muted-foreground">HR · {job.hrName}</span>
                    <a href={`tel:${job.hrPhone}`} className="flex items-center gap-1 text-accent font-bold hover:underline">
                      <Phone className="size-3.5" /> {job.hrPhone}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer id="upskill" className="mt-24 border-t border-border px-6 py-12 bg-card/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-display text-4xl text-primary opacity-40">JOBSIN2026</div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground text-center">
            Designed for the resilient Indian youth · Built for 2026
          </div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            © 2026 JobsIn2026
          </div>
        </div>
      </footer>
    </div>
  );
}
