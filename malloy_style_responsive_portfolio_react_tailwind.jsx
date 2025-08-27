import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Camera, Film, FolderOpen, Mail, Plus, Star, Upload, User, Youtube, Image as ImageIcon, Github, Facebook, Linkedin, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

// ---------- Helpers ----------
const SEC_SPACING = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";
const title = (text) => (
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight"
  >
    {text}
  </motion.h2>
);

// ---------- Local Storage Keys ----------
const LS_KEYS = {
  projects: "portfolio.projects",
  reviews: "portfolio.reviews",
  thumbnails: "portfolio.thumbnails",
  featuredVideo: "portfolio.featuredVideo",
  brand: "portfolio.brand",
};

// ---------- Seed Data (editable in UI) ----------
const seedProjects = [
  {
    id: "p1",
    title: "Product Promo Reel",
    description: "A snappy 45s commercial promo with kinetic typography and sound design.",
    tags: ["Video Edit", "Motion", "Promo"],
    thumb: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: "p2",
    title: "Documentary Teaser",
    description: "Moody teaser cut with atmospheric grade and captions.",
    tags: ["Trailer", "Color Grade"],
    thumb: "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://player.vimeo.com/video/76979871",
  },
];

const seedReviews = [
  {
    id: "r1",
    name: "Sarah Ahmed",
    role: "Brand Manager, Nova Co.",
    avatar: "https://i.pravatar.cc/150?img=47",
    rating: 5,
    text: "Fast delivery, on-brief, and the thumbnails boosted CTR by ~38%.",
  },
  {
    id: "r2",
    name: "Imran Hossain",
    role: "YouTuber @ TechVista",
    avatar: "https://i.pravatar.cc/150?img=13",
    rating: 5,
    text: "Insane attention to detail. My channel finally looks pro.",
  },
  {
    id: "r3",
    name: "Maya Roy",
    role: "Producer, Sunbird Films",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 4,
    text: "Creative cuts and clean sound. Will book again!",
  },
];

const seedThumbs = [
  {
    id: "t1",
    title: "Tech Unboxing",
    src: "https://images.unsplash.com/photo-1519222970733-f546218fa6d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "t2",
    title: "Travel Vlog",
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "t3",
    title: "Gaming Review",
    src: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "t4",
    title: "Cooking Show",
    src: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=1200&auto=format&fit=crop",
  },
];

const seedBrand = {
  name: "Rohan Malloy",
  tagline: "Video Editor • Thumbnail Artist",
};

// ---------- Components ----------
function Navbar({ brand }) {
  return (
    <div className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b">
      <nav className={`${SEC_SPACING} h-16 flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-black text-white grid place-items-center font-bold">RM</div>
          <div className="leading-tight">
            <p className="font-semibold">{brand?.name || "Your Name"}</p>
            <p className="text-xs text-muted-foreground">{brand?.tagline || "Your Tagline"}</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm">
          <a href="#reel" className="hover:opacity-70">Showreel</a>
          <a href="#thumbnails" className="hover:opacity-70">Thumbnails</a>
          <a href="#projects" className="hover:opacity-70">Projects</a>
          <a href="#reviews" className="hover:opacity-70">Reviews</a>
          <a href="#contact" className="hover:opacity-70">Contact</a>
        </div>
        <div className="flex items-center gap-2">
          <a href="#contact"><Button size="sm" className="rounded-2xl">Hire Me</Button></a>
        </div>
      </nav>
    </div>
  );
}

function Hero({ featuredVideo, onSetFeaturedVideo, brand }) {
  const [videoInput, setVideoInput] = useState("");

  return (
    <section className={`${SEC_SPACING} pt-10 pb-16`} id="reel">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight"
          >
            {brand?.name || "Your Name"}
          </motion.h1>
          <p className="mt-3 text-muted-foreground text-base sm:text-lg">
            {brand?.tagline || "Video Editor • Thumbnail Artist"}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Badge variant="secondary" className="rounded-xl"><Film className="w-4 h-4 mr-1"/>Showreel</Badge>
            <Badge variant="secondary" className="rounded-xl"><Camera className="w-4 h-4 mr-1"/>Thumbnails</Badge>
            <Badge variant="secondary" className="rounded-xl"><FolderOpen className="w-4 h-4 mr-1"/>Client Work</Badge>
          </div>

          <div className="mt-6">
            <div className="flex gap-2">
              <Input
                placeholder="Paste YouTube/Vimeo embed URL"
                value={videoInput}
                onChange={(e) => setVideoInput(e.target.value)}
              />
              <Button onClick={() => { if (videoInput) { onSetFeaturedVideo(videoInput); setVideoInput(""); }}}
                className="rounded-2xl"><Youtube className="w-4 h-4 mr-1"/> Set Reel</Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Tip: use an <i>embed</i> link like https://www.youtube.com/embed/...</p>
          </div>
        </div>

        <Card className="overflow-hidden rounded-2xl shadow-sm">
          <div className="aspect-video bg-black">
            {featuredVideo ? (
              <iframe
                title="Showreel"
                src={featuredVideo}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full grid place-items-center text-white/60 text-sm">
                Paste an embed link to show your video
              </div>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}

function Thumbnails({ thumbs, onAddThumb }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [src, setSrc] = useState("");
  const [preview, setPreview] = useState(null);

  return (
    <section className={`${SEC_SPACING} py-16`} id="thumbnails">
      <div className="flex items-end justify-between mb-6">
        {titleUI("Thumbnails Gallery")}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-2xl"><Plus className="w-4 h-4 mr-1"/>Add Thumbnail</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add Thumbnail</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <Input placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
              <Tabs defaultValue="link">
                <TabsList className="grid grid-cols-2 w-full">
                  <TabsTrigger value="link">Image URL</TabsTrigger>
                  <TabsTrigger value="upload">Upload</TabsTrigger>
                </TabsList>
                <TabsContent value="link" className="space-y-3">
                  <Input placeholder="https://..." value={src} onChange={(e)=>setSrc(e.target.value)} />
                </TabsContent>
                <TabsContent value="upload" className="space-y-3">
                  <label className="text-sm text-muted-foreground">Upload a local image</label>
                  <input type="file" accept="image/*" onChange={(e)=>{
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => { setSrc(reader.result); setPreview(reader.result); };
                    reader.readAsDataURL(file);
                  }} />
                  {preview && (
                    <img src={preview} alt="preview" className="rounded-xl border" />
                  )}
                </TabsContent>
              </Tabs>
              <Button
                className="rounded-2xl"
                onClick={()=>{
                  if (!src) return;
                  onAddThumb({ id: crypto.randomUUID(), title, src });
                  setTitle(""); setSrc(""); setPreview(null); setOpen(false);
                }}
              >
                <Upload className="w-4 h-4 mr-1"/> Save Thumbnail
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {thumbs.map((t) => (
          <Card key={t.id} className="overflow-hidden group rounded-2xl">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={t.src} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
            </div>
            <CardFooter className="justify-between items-center">
              <span className="text-sm font-medium truncate" title={t.title}>{t.title}</span>
              <Badge variant="secondary" className="rounded-xl text-[10px] py-0.5 px-2 flex items-center gap-1"><ImageIcon className="w-3 h-3"/> JPG/PNG</Badge>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Projects({ projects, onAddProject }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", tags: "", thumb: "", videoUrl: "" });

  return (
    <section className={`${SEC_SPACING} py-16`} id="projects">
      <div className="flex items-end justify-between mb-6">
        {titleUI("Projects")}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-2xl"><Plus className="w-4 h-4 mr-1"/>Upload Project</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Upload Project</DialogTitle>
            </DialogHeader>
            <div className="grid gap-3">
              <Input placeholder="Title" value={form.title} onChange={(e)=>setForm({ ...form, title: e.target.value })} />
              <Textarea placeholder="Short description" value={form.description} onChange={(e)=>setForm({ ...form, description: e.target.value })} />
              <Input placeholder="Tags (comma separated)" value={form.tags} onChange={(e)=>setForm({ ...form, tags: e.target.value })} />
              <Input placeholder="Thumbnail URL (or paste DataURL)" value={form.thumb} onChange={(e)=>setForm({ ...form, thumb: e.target.value })} />
              <Input placeholder="Video embed URL (YouTube/Vimeo)" value={form.videoUrl} onChange={(e)=>setForm({ ...form, videoUrl: e.target.value })} />
              <Button className="rounded-2xl" onClick={()=>{
                if (!form.title) return;
                onAddProject({ id: crypto.randomUUID(), ...form, tags: form.tags.split(",").map(s=>s.trim()).filter(Boolean) });
                setForm({ title: "", description: "", tags: "", thumb: "", videoUrl: "" });
                setOpen(false);
              }}>
                <Upload className="w-4 h-4 mr-1"/> Save Project
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p)=> (
          <Card key={p.id} className="rounded-2xl overflow-hidden flex flex-col">
            <div className="aspect-video bg-muted/40 overflow-hidden">
              {p.thumb ? (
                <img src={p.thumb} alt={p.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full grid place-items-center text-muted-foreground text-sm">No thumbnail</div>
              )}
            </div>
            <CardHeader>
              <CardTitle className="text-lg">{p.title}</CardTitle>
              <CardDescription>{p.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex flex-wrap gap-2">
                {p.tags?.map((t, i)=> (
                  <Badge key={i} variant="secondary" className="rounded-xl">{t}</Badge>
                ))}
              </div>
            </CardContent>
            {p.videoUrl && (
              <div className="p-4 pt-0">
                <div className="aspect-video rounded-xl overflow-hidden border">
                  <iframe title={p.title} src={p.videoUrl} className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}

function Reviews({ reviews, onAddReview }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", text: "", avatar: "", rating: 5 });

  return (
    <section className={`${SEC_SPACING} py-16`} id="reviews">
      <div className="flex items-end justify-between mb-6">
        {titleUI("Client Reviews")}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-2xl"><Plus className="w-4 h-4 mr-1"/>Add Review</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader><DialogTitle>Add Review</DialogTitle></DialogHeader>
            <div className="grid gap-3">
              <Input placeholder="Client Name" value={form.name} onChange={(e)=>setForm({ ...form, name: e.target.value })} />
              <Input placeholder="Role/Company" value={form.role} onChange={(e)=>setForm({ ...form, role: e.target.value })} />
              <Textarea placeholder="Feedback" value={form.text} onChange={(e)=>setForm({ ...form, text: e.target.value })} />
              <Input placeholder="Avatar URL (optional)" value={form.avatar} onChange={(e)=>setForm({ ...form, avatar: e.target.value })} />
              <Input type="number" min={1} max={5} placeholder="Rating (1-5)" value={form.rating} onChange={(e)=>setForm({ ...form, rating: Number(e.target.value) })} />
              <Button className="rounded-2xl" onClick={()=>{
                if (!form.name || !form.text) return;
                onAddReview({ id: crypto.randomUUID(), ...form });
                setForm({ name: "", role: "", text: "", avatar: "", rating: 5 });
                setOpen(false);
              }}>
                <Upload className="w-4 h-4 mr-1"/> Save Review
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((r)=> (
          <Card key={r.id} className="rounded-2xl">
            <CardHeader className="flex-row items-center gap-3">
              <Avatar>
                {r.avatar ? <AvatarImage src={r.avatar} alt={r.name} /> : <AvatarFallback><User className="w-4 h-4"/></AvatarFallback>}
              </Avatar>
              <div className="grid">
                <CardTitle className="text-base">{r.name}</CardTitle>
                <CardDescription>{r.role}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{`"${r.text}"`}</p>
              <div className="mt-3 flex items-center gap-1">
                {Array.from({ length: r.rating || 5 }).map((_, i)=> (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className={`${SEC_SPACING} py-16`} id="contact">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-3">
          {titleUI("Let’s work together")}
          <p className="text-muted-foreground">Tell me about your project, timeline, and budget. I reply within 24 hours.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Badge className="rounded-xl" variant="secondary"><Youtube className="w-4 h-4 mr-1"/> YouTube Editing</Badge>
            <Badge className="rounded-xl" variant="secondary"><ImageIcon className="w-4 h-4 mr-1"/> Thumbnail Design</Badge>
            <Badge className="rounded-xl" variant="secondary"><Film className="w-4 h-4 mr-1"/> Short-form Reels</Badge>
          </div>
          <div className="flex gap-3 pt-4">
            <a href="mailto:you@example.com"><Button className="rounded-2xl"><Mail className="w-4 h-4 mr-1"/> Email Me</Button></a>
            <a href="#" target="_blank" rel="noreferrer" className="inline-flex"><Button variant="outline" className="rounded-2xl"><Globe className="w-4 h-4 mr-1"/> Website</Button></a>
          </div>
          <div className="flex gap-3 pt-4 text-sm text-muted-foreground">
            <a className="flex items-center gap-2 hover:opacity-80" href="#" target="_blank" rel="noreferrer"><Github className="w-4 h-4"/> GitHub</a>
            <a className="flex items-center gap-2 hover:opacity-80" href="#" target="_blank" rel="noreferrer"><Linkedin className="w-4 h-4"/> LinkedIn</a>
            <a className="flex items-center gap-2 hover:opacity-80" href="#" target="_blank" rel="noreferrer"><Facebook className="w-4 h-4"/> Facebook</a>
          </div>
        </div>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Quick Message</CardTitle>
            <CardDescription>Send a quick note. This demo uses mailto (no backend needed).</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={(e)=>{
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const name = fd.get("name");
              const email = fd.get("email");
              const message = fd.get("message");
              const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
              const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
              window.location.href = `mailto:you@example.com?subject=${subject}&body=${body}`;
            }} className="grid gap-3">
              <Input name="name" placeholder="Your name" required />
              <Input name="email" type="email" placeholder="Your email" required />
              <Textarea name="message" placeholder="Message" required rows={5} />
              <Button type="submit" className="rounded-2xl">Send</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Footer({ brand }) {
  return (
    <footer className="border-t mt-10">
      <div className={`${SEC_SPACING} py-8 flex flex-col sm:flex-row items-center justify-between gap-3`}>
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} {brand?.name || "Your Name"}. All rights reserved.</p>
        <div className="text-xs text-muted-foreground">Built with ❤ — responsive & fast.</div>
      </div>
    </footer>
  );
}

function titleUI(t){
  return (
    <div>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t}</h2>
    </div>
  );
}

// ---------- Main App ----------
export default function PortfolioMalloy() {
  const [projects, setProjects] = useState(() => JSON.parse(localStorage.getItem(LS_KEYS.projects) || "null") || seedProjects);
  const [reviews, setReviews] = useState(() => JSON.parse(localStorage.getItem(LS_KEYS.reviews) || "null") || seedReviews);
  const [thumbs, setThumbs] = useState(() => JSON.parse(localStorage.getItem(LS_KEYS.thumbnails) || "null") || seedThumbs);
  const [featuredVideo, setFeaturedVideo] = useState(() => localStorage.getItem(LS_KEYS.featuredVideo) || "");
  const [brand, setBrand] = useState(() => JSON.parse(localStorage.getItem(LS_KEYS.brand) || "null") || seedBrand);

  // Persist
  useEffect(()=>{ localStorage.setItem(LS_KEYS.projects, JSON.stringify(projects)); }, [projects]);
  useEffect(()=>{ localStorage.setItem(LS_KEYS.reviews, JSON.stringify(reviews)); }, [reviews]);
  useEffect(()=>{ localStorage.setItem(LS_KEYS.thumbnails, JSON.stringify(thumbs)); }, [thumbs]);
  useEffect(()=>{ localStorage.setItem(LS_KEYS.featuredVideo, featuredVideo || ""); }, [featuredVideo]);
  useEffect(()=>{ localStorage.setItem(LS_KEYS.brand, JSON.stringify(brand)); }, [brand]);

  // Simple brand editor inline
  const [editingBrand, setEditingBrand] = useState(false);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar brand={brand} />

      <main>
        <section className={`${SEC_SPACING} pt-8`}> 
          <Card className="rounded-2xl border-dashed">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
                <div className="text-sm text-muted-foreground">Personalize your site: name, tagline & showreel.</div>
                <div className="flex gap-2">
                  <Dialog open={editingBrand} onOpenChange={setEditingBrand}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" className="rounded-2xl">Edit Brand</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader><DialogTitle>Brand Settings</DialogTitle></DialogHeader>
                      <div className="grid gap-3">
                        <Input value={brand.name} onChange={(e)=>setBrand({ ...brand, name: e.target.value })} placeholder="Your name" />
                        <Input value={brand.tagline} onChange={(e)=>setBrand({ ...brand, tagline: e.target.value })} placeholder="Tagline" />
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <Hero featuredVideo={featuredVideo} onSetFeaturedVideo={setFeaturedVideo} brand={brand} />
        <Thumbnails thumbs={thumbs} onAddThumb={(t)=> setThumbs([t, ...thumbs])} />
        <Projects projects={projects} onAddProject={(p)=> setProjects([p, ...projects])} />
        <Reviews reviews={reviews} onAddReview={(r)=> setReviews([r, ...reviews])} />
        <Contact />
      </main>

      <Footer brand={brand} />
    </div>
  );
}

// ---------- Tailwind utility notes ----------
// This component assumes Tailwind CSS, shadcn/ui, lucide-react, and framer-motion are available.
// Replace placeholder links (mailto/socials) with your real links.
// All content (projects, thumbnails, reviews, video, brand) is editable in-app and persists to localStorage.
