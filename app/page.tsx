'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
// Card components available if needed
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import {
  ChevronDown,
  ExternalLink,
  Mail,
  Github,
  Linkedin,
  Globe,
  Copy,
  Check,
  Loader2,
  FlaskConical,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Zap,
  BrainCircuit,
  Activity
} from 'lucide-react'

// ----- Constants -----
const AGENT_ID = '6999612e730bbd74d53e89cf'

const PROJECTS = [
  {
    id: 'qnd',
    initial: 'Q',
    color: 'hsl(265, 89%, 72%)',
    title: 'Quantum Neural Dashboard',
    tagline: 'AI-powered analytics platform',
    tech: ['React', 'Python', 'TensorFlow'],
    description: 'A cutting-edge analytics platform that leverages quantum-inspired neural network architectures to process and visualize complex datasets. Features real-time anomaly detection, predictive modeling, and interactive 3D data visualizations powered by TensorFlow. Built with a React frontend for seamless user interactions and Python backend for heavy computation.',
    links: { demo: '#', github: '#' },
  },
  {
    id: 'ncms',
    initial: 'N',
    color: 'hsl(135, 94%, 60%)',
    title: 'Nebula CMS',
    tagline: 'Real-time collaborative content management',
    tech: ['Next.js', 'WebSocket', 'PostgreSQL'],
    description: 'A next-generation content management system built for teams that need real-time collaboration. Features include live cursors, conflict-free replicated data types (CRDTs) for simultaneous editing, role-based access control, and a plugin architecture. Powered by WebSocket connections and PostgreSQL for robust data persistence.',
    links: { demo: '#', github: '#' },
  },
  {
    id: 'sag',
    initial: 'S',
    color: 'hsl(191, 97%, 70%)',
    title: 'Stellar API Gateway',
    tagline: 'High-performance microservices orchestrator',
    tech: ['Go', 'gRPC', 'Kubernetes'],
    description: 'A blazing-fast API gateway designed to handle millions of requests per second with sub-millisecond latency. Implements intelligent load balancing, circuit breaking, rate limiting, and distributed tracing. Built in Go for performance and deployed on Kubernetes for auto-scaling and resilience.',
    links: { demo: '#', github: '#' },
  },
  {
    id: 'cds',
    initial: 'C',
    color: 'hsl(326, 100%, 68%)',
    title: 'Cosmic Design System',
    tagline: 'Space-themed UI component library',
    tech: ['TypeScript', 'Storybook', 'Tailwind'],
    description: 'A comprehensive design system with 60+ accessible, themeable components inspired by cosmic aesthetics. Includes dark/light mode support, animation presets, responsive grid layouts, and full Storybook documentation. Used across 50+ internal and external projects with 99.8% accessibility compliance.',
    links: { demo: '#', github: '#' },
  },
  {
    id: 'va',
    initial: 'V',
    color: 'hsl(31, 100%, 65%)',
    title: 'Void Analytics',
    tagline: 'Privacy-first web analytics engine',
    tech: ['Rust', 'ClickHouse', 'WebAssembly'],
    description: 'A privacy-respecting web analytics platform that processes data on the edge using WebAssembly. No cookies, no personal data collection, full GDPR compliance by design. Uses Rust for the core engine and ClickHouse for high-speed analytical queries over billions of events.',
    links: { demo: '#', github: '#' },
  },
  {
    id: 'pm',
    initial: 'P',
    color: 'hsl(265, 89%, 72%)',
    title: 'Photon Marketplace',
    tagline: 'Decentralized digital asset exchange',
    tech: ['Solidity', 'React', 'IPFS'],
    description: 'A decentralized marketplace for digital assets including NFTs, digital art, and creative works. Features smart contract-based escrow, IPFS-powered decentralized storage, gasless meta-transactions, and a beautiful React frontend. Supports multiple blockchain networks and wallet providers.',
    links: { demo: '#', github: '#' },
  },
]

const SKILLS = [
  { name: 'React', color: 'hsl(191, 97%, 70%)', proficiency: 95, desc: 'Building complex SPAs, custom hooks, performance optimization, state management with Zustand/Redux.' },
  { name: 'TypeScript', color: 'hsl(265, 89%, 72%)', proficiency: 92, desc: 'Type-safe development, generics, utility types, declaration files, and full-stack TypeScript projects.' },
  { name: 'Python', color: 'hsl(135, 94%, 60%)', proficiency: 90, desc: 'ML/AI pipelines, data processing, Django/FastAPI backends, automation scripts, and scientific computing.' },
  { name: 'Node.js', color: 'hsl(135, 94%, 60%)', proficiency: 88, desc: 'Express/Fastify APIs, WebSocket servers, streaming architectures, and microservice development.' },
  { name: 'Go', color: 'hsl(191, 97%, 70%)', proficiency: 82, desc: 'High-performance services, concurrent programming, API gateways, and systems-level tooling.' },
  { name: 'TensorFlow', color: 'hsl(31, 100%, 65%)', proficiency: 78, desc: 'Neural network design, model training/deployment, transfer learning, and edge ML inference.' },
  { name: 'Kubernetes', color: 'hsl(326, 100%, 68%)', proficiency: 80, desc: 'Container orchestration, Helm charts, service mesh (Istio), CI/CD pipelines, and cloud-native architecture.' },
  { name: 'PostgreSQL', color: 'hsl(265, 89%, 72%)', proficiency: 85, desc: 'Complex queries, database design, indexing strategies, replication, and performance tuning.' },
]

const TIMELINE = [
  {
    role: 'Senior Software Engineer',
    company: 'Nebula Corp',
    period: '2023 - Present',
    achievements: [
      'Led development of quantum computing interfaces used by 200+ researchers',
      'Architected microservices platform reducing deployment time by 70%',
      'Mentored team of 8 engineers across frontend and backend disciplines',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Stellar Systems',
    period: '2021 - 2023',
    achievements: [
      'Built microservices architecture serving 10M+ monthly active users',
      'Implemented real-time data pipeline processing 50K events/second',
      'Reduced infrastructure costs by 40% through optimization initiatives',
    ],
  },
  {
    role: 'Frontend Engineer',
    company: 'Cosmic Labs',
    period: '2019 - 2021',
    achievements: [
      'Designed and implemented component library used by 50+ projects',
      'Achieved 99.8% accessibility compliance across all products',
      'Led migration from legacy jQuery codebase to modern React architecture',
    ],
  },
]

const CONTACTS = [
  { icon: 'mail', label: 'Email', value: 'lalitha@example.com', href: 'mailto:lalitha@example.com' },
  { icon: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/lalithakashyap', href: 'https://linkedin.com/in/lalithakashyap' },
  { icon: 'github', label: 'GitHub', value: 'github.com/lalithakashyap', href: 'https://github.com/lalithakashyap' },
  { icon: 'globe', label: 'Portfolio', value: 'lalithakashyap.dev', href: 'https://lalithakashyap.dev' },
]

const DIMENSION_LABELS = ['Singularity', 'Projects', 'Contact', 'Skills & Work']

const SAMPLE_CONTENT = {
  content: 'Lalitha Kashyap is a senior software engineer with deep expertise in building scalable distributed systems and AI-powered applications. With over 5 years of experience spanning frontend, backend, and DevOps, she brings a holistic approach to software development. Her work on quantum computing interfaces at Nebula Corp has been recognized as industry-leading, combining cutting-edge research with practical engineering solutions.',
  content_type: 'bio_text',
  tone: 'professional yet imaginative',
}

// ----- ErrorBoundary -----
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// ----- Markdown Renderer -----
function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold">
        {part}
      </strong>
    ) : (
      part
    )
  )
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return (
            <h4 key={i} className="font-semibold text-sm mt-3 mb-1">
              {line.slice(4)}
            </h4>
          )
        if (line.startsWith('## '))
          return (
            <h3 key={i} className="font-semibold text-base mt-3 mb-1">
              {line.slice(3)}
            </h3>
          )
        if (line.startsWith('# '))
          return (
            <h2 key={i} className="font-bold text-lg mt-4 mb-2">
              {line.slice(2)}
            </h2>
          )
        if (line.startsWith('- ') || line.startsWith('* '))
          return (
            <li key={i} className="ml-4 list-disc text-sm">
              {formatInline(line.slice(2))}
            </li>
          )
        if (/^\d+\.\s/.test(line))
          return (
            <li key={i} className="ml-4 list-decimal text-sm">
              {formatInline(line.replace(/^\d+\.\s/, ''))}
            </li>
          )
        if (!line.trim()) return <div key={i} className="h-1" />
        return (
          <p key={i} className="text-sm">
            {formatInline(line)}
          </p>
        )
      })}
    </div>
  )
}

// ----- Star Field Canvas -----
function StarFieldCanvas({ parallaxX, parallaxY }: { parallaxX: number; parallaxY: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const starsRef = useRef<{ x: number; y: number; size: number; speed: number; opacity: number }[]>([])
  const animRef = useRef<number>(0)
  const phaseRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    if (starsRef.current.length === 0) {
      const starCount = Math.min(200, Math.floor(window.innerWidth * 0.15))
      starsRef.current = Array.from({ length: starCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.5 + 0.1,
        opacity: Math.random() * 0.7 + 0.3,
      }))
    }

    const animate = () => {
      if (!canvas || !ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      phaseRef.current += 0.005

      starsRef.current.forEach((star) => {
        const px = star.x + parallaxX * star.speed * 30
        const py = star.y + parallaxY * star.speed * 30
        const twinkle = Math.sin(phaseRef.current * star.speed * 10 + star.x) * 0.3 + 0.7
        ctx.beginPath()
        ctx.arc(
          ((px % canvas.width) + canvas.width) % canvas.width,
          ((py % canvas.height) + canvas.height) % canvas.height,
          star.size,
          0,
          Math.PI * 2
        )
        ctx.fillStyle = `rgba(248, 248, 242, ${star.opacity * twinkle})`
        ctx.fill()
      })

      animRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animRef.current)
    }
  }, [parallaxX, parallaxY])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ willChange: 'transform' }}
    />
  )
}

// ----- Blackhole Component -----
function Blackhole() {
  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, hsla(265, 89%, 72%, 0.15) 0%, transparent 70%)',
          animation: 'pulse-ring 4s ease-in-out infinite',
          willChange: 'transform',
        }}
      />
      <div
        className="absolute rounded-full border-2"
        style={{
          width: '100%',
          height: '100%',
          borderColor: 'hsla(265, 89%, 72%, 0.2)',
          animation: 'accretion-spin 20s linear infinite',
          willChange: 'transform',
        }}
      />
      <div
        className="absolute rounded-full border-2"
        style={{
          width: '80%',
          height: '80%',
          borderColor: 'hsla(191, 97%, 70%, 0.25)',
          animation: 'accretion-spin 15s linear infinite reverse',
          willChange: 'transform',
        }}
      />
      <div
        className="absolute rounded-full border-2"
        style={{
          width: '60%',
          height: '60%',
          borderColor: 'hsla(326, 100%, 68%, 0.3)',
          animation: 'accretion-spin 10s linear infinite',
          willChange: 'transform',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '45%',
          height: '45%',
          background: 'conic-gradient(from 0deg, hsla(265, 89%, 72%, 0.4), hsla(191, 97%, 70%, 0.3), hsla(326, 100%, 68%, 0.4), hsla(135, 94%, 60%, 0.3), hsla(265, 89%, 72%, 0.4))',
          animation: 'accretion-spin 8s linear infinite reverse',
          filter: 'blur(4px)',
          willChange: 'transform',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '30%',
          height: '30%',
          background: 'radial-gradient(circle, hsl(231, 18%, 8%) 60%, hsla(265, 89%, 72%, 0.3) 100%)',
          boxShadow: '0 0 40px 10px hsla(265, 89%, 72%, 0.2), inset 0 0 20px 5px hsla(265, 89%, 72%, 0.1)',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '18%',
          height: '18%',
          background: 'hsl(231, 18%, 6%)',
          boxShadow: 'inset 0 0 30px 10px rgba(0,0,0,0.8)',
        }}
      />
    </div>
  )
}

// ----- Dot Navigation -----
function DotNav({ current, total, onNavigate }: { current: number; total: number; onNavigate: (i: number) => void }) {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onNavigate(i)}
          className="group relative flex items-center"
          aria-label={`Go to ${DIMENSION_LABELS[i]}`}
        >
          <span
            className={cn(
              'block w-3 h-3 rounded-full border-2 transition-all duration-500',
              i === current
                ? 'border-primary bg-primary scale-125'
                : 'border-muted-foreground/50 bg-transparent hover:border-primary/70 hover:scale-110'
            )}
            style={i === current ? { boxShadow: '0 0 12px hsla(265, 89%, 72%, 0.6)' } : {}}
          />
          <span className="absolute right-6 whitespace-nowrap text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-card/80 backdrop-blur-sm px-2 py-1 rounded">
            {DIMENSION_LABELS[i]}
          </span>
        </button>
      ))}
    </div>
  )
}

// ----- Contact Icon Component -----
function ContactIcon({ type }: { type: string }) {
  switch (type) {
    case 'mail':
      return <Mail className="w-5 h-5" />
    case 'linkedin':
      return <Linkedin className="w-5 h-5" />
    case 'github':
      return <Github className="w-5 h-5" />
    case 'globe':
      return <Globe className="w-5 h-5" />
    default:
      return <ExternalLink className="w-5 h-5" />
  }
}

// ----- Constellation SVG -----
function ConstellationSVG() {
  const points = [
    { x: 100, y: 80 },
    { x: 250, y: 140 },
    { x: 180, y: 260 },
    { x: 350, y: 200 },
    { x: 420, y: 100 },
    { x: 500, y: 250 },
    { x: 320, y: 320 },
    { x: 150, y: 350 },
  ]
  const lines: [number, number][] = [
    [0, 1], [1, 3], [3, 4], [1, 2], [2, 7],
    [3, 5], [5, 6], [6, 7], [2, 6],
  ]

  return (
    <svg
      viewBox="0 0 600 400"
      className="w-full max-w-lg mx-auto opacity-30"
      style={{ willChange: 'transform' }}
    >
      {lines.map(([a, b], i) => (
        <line
          key={i}
          x1={points[a].x}
          y1={points[a].y}
          x2={points[b].x}
          y2={points[b].y}
          stroke="hsl(265, 89%, 72%)"
          strokeWidth="1"
          strokeDasharray="1000"
          style={{
            animation: `draw-line 3s ease-in-out ${i * 0.3}s forwards`,
            strokeDashoffset: 1000,
          }}
        />
      ))}
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="3"
          fill="hsl(191, 97%, 70%)"
          style={{
            animation: `star-twinkle ${2 + i * 0.3}s ease-in-out infinite`,
          }}
        />
      ))}
    </svg>
  )
}

// ----- Skill Planet Card (mobile) -----
function SkillPlanetCard({
  skill,
  onClick,
}: {
  skill: typeof SKILLS[number]
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card/30 backdrop-blur-sm border border-border/30 hover:border-primary/50 transition-all duration-300 hover:scale-105 cursor-pointer"
      style={{ boxShadow: `0 0 15px ${skill.color.replace(')', ', 0.12)').replace('hsl(', 'hsla(')}` }}
    >
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold"
        style={{
          background: `${skill.color.replace(')', ', 0.2)').replace('hsl(', 'hsla(')}`,
          color: skill.color,
          border: `2px solid ${skill.color.replace(')', ', 0.4)').replace('hsl(', 'hsla(')}`,
        }}
      >
        {skill.name.slice(0, 2)}
      </div>
      <span className="text-xs text-foreground/80">{skill.name}</span>
    </button>
  )
}

// ----- Content Generation Panel -----
function ContentPanel() {
  const [contentType, setContentType] = useState('project_description')
  const [brief, setBrief] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [generatedContent, setGeneratedContent] = useState('')
  const [generatedMeta, setGeneratedMeta] = useState<{ content_type: string; tone: string }>({ content_type: '', tone: '' })
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!brief.trim()) return
    setLoading(true)
    setError(null)
    setGeneratedContent('')
    try {
      const result = await callAIAgent(
        `Generate a ${contentType.replace(/_/g, ' ')} for: ${brief}`,
        AGENT_ID
      )
      if (result.success && result?.response?.result) {
        const content = result.response.result.content ?? ''
        const cType = result.response.result.content_type ?? ''
        const tone = result.response.result.tone ?? ''
        setGeneratedContent(typeof content === 'string' ? content : JSON.stringify(content))
        setGeneratedMeta({ content_type: typeof cType === 'string' ? cType : '', tone: typeof tone === 'string' ? tone : '' })
      } else {
        setError(result?.error ?? 'Failed to generate content')
      }
    } catch (err) {
      setError('An error occurred while generating content')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedContent)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback silent
    }
  }

  return (
    <div className="flex flex-col gap-5 h-full">
      <div>
        <Label className="text-sm text-muted-foreground mb-2 block">Content Type</Label>
        <Select value={contentType} onValueChange={setContentType}>
          <SelectTrigger className="bg-card border-border">
            <SelectValue placeholder="Select content type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="project_description">Project Description</SelectItem>
            <SelectItem value="skill_summary">Skill Summary</SelectItem>
            <SelectItem value="bio_text">Bio Text</SelectItem>
            <SelectItem value="section_copy">Section Copy</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-sm text-muted-foreground mb-2 block">Content Brief</Label>
        <Textarea
          placeholder="Describe what you want to generate..."
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          className="bg-card border-border min-h-[100px] resize-none"
        />
      </div>

      <Button
        onClick={handleGenerate}
        disabled={loading || !brief.trim()}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Content
          </>
        )}
      </Button>

      {error && (
        <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm">
          {error}
        </div>
      )}

      {generatedContent && (
        <div className="flex flex-col gap-3">
          <div className="relative p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50">
            <ScrollArea className="max-h-[300px]">
              <div className="pr-4">{renderMarkdown(generatedContent)}</div>
            </ScrollArea>
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 p-2 rounded-lg bg-secondary/80 hover:bg-secondary transition-colors"
              aria-label="Copy content"
            >
              {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
            </button>
          </div>
          <div className="flex gap-2">
            {generatedMeta.content_type && (
              <Badge variant="secondary" className="text-xs">
                {generatedMeta.content_type.replace(/_/g, ' ')}
              </Badge>
            )}
            {generatedMeta.tone && (
              <Badge variant="outline" className="text-xs">
                {generatedMeta.tone}
              </Badge>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ----- Warp Overlay -----
function WarpOverlay({ active }: { active: boolean }) {
  if (!active) return null
  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
      <div
        className="w-4 h-4 rounded-full"
        style={{
          background: 'radial-gradient(circle, hsla(265, 89%, 72%, 0.9), hsla(191, 97%, 70%, 0.6), transparent)',
          animation: 'warp-overlay 800ms ease-out forwards',
          willChange: 'transform, opacity',
        }}
      />
    </div>
  )
}

// ===== MAIN PAGE =====
export default function Page() {
  const [currentDimension, setCurrentDimension] = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const [sectionVisible, setSectionVisible] = useState(true)
  const [parallaxX, setParallaxX] = useState(0)
  const [parallaxY, setParallaxY] = useState(0)
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[number] | null>(null)
  const [selectedSkill, setSelectedSkill] = useState<typeof SKILLS[number] | null>(null)
  const [showSampleData, setShowSampleData] = useState(false)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Mouse parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setParallaxX(x)
      setParallaxY(y)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Warp transition
  const warpTo = useCallback(
    (dim: number) => {
      if (dim === currentDimension || transitioning) return
      setTransitioning(true)
      setSectionVisible(false)
      setTimeout(() => {
        setCurrentDimension(dim)
        setSectionVisible(true)
        setTimeout(() => setTransitioning(false), 400)
      }, 500)
    },
    [currentDimension, transitioning]
  )

  // Handle landing click
  const handleLandingClick = useCallback(() => {
    if (currentDimension === 0) {
      warpTo(1)
    }
  }, [currentDimension, warpTo])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background text-foreground overflow-hidden relative">
        {/* Warp overlay */}
        <WarpOverlay active={transitioning} />

        {/* Dot Navigation */}
        {currentDimension > 0 && (
          <DotNav current={currentDimension} total={4} onNavigate={warpTo} />
        )}

        {/* Content Lab Trigger */}
        <Sheet>
          <SheetTrigger asChild>
            <button
              className="fixed top-5 right-5 z-40 flex items-center gap-2 px-3 py-2 rounded-full bg-card/60 backdrop-blur-xl border border-border/50 text-foreground/80 hover:text-foreground hover:border-primary/50 transition-all duration-300 text-sm"
              style={{ boxShadow: '0 0 20px hsla(265, 89%, 72%, 0.15)' }}
              onClick={() => setActiveAgentId(AGENT_ID)}
            >
              <FlaskConical className="w-4 h-4" />
              <span className="hidden md:inline">Content Lab</span>
            </button>
          </SheetTrigger>
          <SheetContent className="bg-background border-border w-full sm:max-w-md">
            <SheetHeader>
              <SheetTitle className="text-foreground flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Content Generation Lab
              </SheetTitle>
              <SheetDescription className="text-muted-foreground">
                Generate polished portfolio content using AI
              </SheetDescription>
            </SheetHeader>
            <div className="mt-6">
              <ContentPanel />
            </div>
          </SheetContent>
        </Sheet>

        {/* Sample Data Toggle */}
        <div className="fixed top-5 left-5 z-40 flex items-center gap-2 px-3 py-2 rounded-full bg-card/60 backdrop-blur-xl border border-border/50">
          <Label htmlFor="sample-toggle" className="text-xs text-muted-foreground cursor-pointer">
            Sample Data
          </Label>
          <Switch
            id="sample-toggle"
            checked={showSampleData}
            onCheckedChange={setShowSampleData}
          />
        </div>

        {/* ===== DIMENSION 0: SINGULARITY ===== */}
        {currentDimension === 0 && (
          <div
            className="min-h-screen relative flex flex-col items-center justify-center cursor-pointer select-none"
            onClick={handleLandingClick}
            style={{
              opacity: sectionVisible ? 1 : 0,
              transition: 'opacity 500ms ease-in-out',
            }}
          >
            <StarFieldCanvas parallaxX={parallaxX} parallaxY={parallaxY} />

            {/* Ambient glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, hsla(265, 89%, 72%, 0.08) 0%, transparent 60%)',
              }}
            />

            <div className="relative z-10 flex flex-col items-center gap-8">
              <Blackhole />

              <div
                className="text-center"
                style={{ animation: 'float 6s ease-in-out infinite', willChange: 'transform' }}
              >
                <h1
                  className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
                  style={{
                    color: 'hsl(60, 30%, 96%)',
                    textShadow: '0 0 40px hsla(265, 89%, 72%, 0.4), 0 0 80px hsla(265, 89%, 72%, 0.2)',
                  }}
                >
                  Lalitha Kashyap
                </h1>
                <p className="mt-4 text-lg md:text-xl text-muted-foreground tracking-wide">
                  Explorer of Digital Dimensions
                </p>
              </div>
            </div>

            {/* Enter prompt */}
            <div
              className="absolute bottom-12 flex flex-col items-center gap-2 text-muted-foreground z-10"
              style={{ animation: 'chevron-bounce 2s ease-in-out infinite', willChange: 'transform, opacity' }}
            >
              <span className="text-sm tracking-widest uppercase">Enter the Multiverse</span>
              <ChevronDown className="w-5 h-5" />
            </div>
          </div>
        )}

        {/* ===== DIMENSION 1: PROJECTS ===== */}
        {currentDimension === 1 && (
          <div
            className="min-h-screen relative px-6 py-16 md:px-12 lg:px-20"
            style={{
              opacity: sectionVisible ? 1 : 0,
              transform: sectionVisible ? 'scale(1)' : 'scale(0.95)',
              transition: 'opacity 500ms ease-in-out, transform 500ms ease-in-out',
            }}
          >
            {/* Particle background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={`p1-${i}`}
                  className="absolute rounded-full"
                  style={{
                    width: '2px',
                    height: '2px',
                    left: `${(i * 37 + 13) % 100}%`,
                    top: `${(i * 53 + 7) % 100}%`,
                    background: 'hsla(265, 89%, 72%, 0.3)',
                    animation: `star-twinkle ${3 + (i % 5)}s ease-in-out ${(i % 4)}s infinite`,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">
              {/* Title */}
              <div className="text-center mb-12">
                <h2
                  className="text-3xl md:text-5xl font-bold"
                  style={{
                    textShadow: '0 0 30px hsla(265, 89%, 72%, 0.4)',
                    animation: 'fade-in-up 600ms ease-out',
                  }}
                >
                  Universe I: Projects
                </h2>
                <p className="mt-3 text-muted-foreground">Creations across the digital cosmos</p>
              </div>

              {/* Project Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {PROJECTS.map((project, idx) => (
                  <button
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="text-left group relative rounded-xl p-6 bg-card/30 backdrop-blur-xl border border-border/30 transition-all duration-500 hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50"
                    style={{
                      animation: `fade-in-up 600ms ease-out ${idx * 100}ms both`,
                      willChange: 'transform',
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement
                      el.style.boxShadow = `0 0 30px ${project.color.replace('hsl(', 'hsla(').replace(')', ', 0.3)')}`;
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement
                      el.style.boxShadow = 'none'
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center text-lg font-bold mb-4"
                      style={{
                        background: project.color.replace('hsl(', 'hsla(').replace(')', ', 0.15)'),
                        color: project.color,
                        border: `1px solid ${project.color.replace('hsl(', 'hsla(').replace(')', ', 0.3)')}`,
                      }}
                    >
                      {project.initial}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{project.tagline}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Badge key={t} variant="secondary" className="text-xs bg-secondary/50">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </button>
                ))}
              </div>

              {/* Next Portal */}
              <div className="flex justify-center mt-12">
                <Button
                  onClick={() => warpTo(2)}
                  variant="outline"
                  className="border-primary/50 text-primary hover:bg-primary/10 hover:border-primary transition-all duration-500 px-8 py-3"
                  style={{ boxShadow: '0 0 20px hsla(265, 89%, 72%, 0.2)', animation: 'pulse-glow 3s ease-in-out infinite' }}
                >
                  <span>Next Portal</span>
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Project Dialog */}
            <Dialog open={selectedProject !== null} onOpenChange={(open) => { if (!open) setSelectedProject(null) }}>
              <DialogContent className="bg-card border-border max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-foreground flex items-center gap-3">
                    {selectedProject && (
                      <span
                        className="inline-flex w-10 h-10 rounded-lg items-center justify-center text-sm font-bold flex-shrink-0"
                        style={{
                          background: selectedProject.color.replace('hsl(', 'hsla(').replace(')', ', 0.15)'),
                          color: selectedProject.color,
                          border: `1px solid ${selectedProject.color.replace('hsl(', 'hsla(').replace(')', ', 0.3)')}`,
                        }}
                      >
                        {selectedProject.initial}
                      </span>
                    )}
                    {selectedProject?.title ?? ''}
                  </DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    {selectedProject?.tagline ?? ''}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 space-y-4">
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    {selectedProject?.description ?? ''}
                  </p>
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {Array.isArray(selectedProject?.tech) && selectedProject.tech.map((t) => (
                        <Badge key={t} variant="secondary" className="text-xs">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button variant="outline" size="sm" className="text-xs">
                      <ExternalLink className="w-3 h-3 mr-1" /> Live Demo
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs">
                      <Github className="w-3 h-3 mr-1" /> Source Code
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )}

        {/* ===== DIMENSION 2: CONTACT ===== */}
        {currentDimension === 2 && (
          <div
            className="min-h-screen relative flex flex-col items-center justify-center px-6 py-16"
            style={{
              opacity: sectionVisible ? 1 : 0,
              transform: sectionVisible ? 'scale(1)' : 'scale(0.95)',
              transition: 'opacity 500ms ease-in-out, transform 500ms ease-in-out',
            }}
          >
            {/* Aurora gradient background */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, hsla(265, 89%, 72%, 0.08) 0%, hsla(191, 97%, 70%, 0.05) 30%, hsla(326, 100%, 68%, 0.06) 60%, hsla(135, 94%, 60%, 0.04) 100%)',
                backgroundSize: '400% 400%',
                animation: 'gradient-shift 15s ease infinite',
              }}
            />

            <div className="relative z-10 max-w-4xl w-full mx-auto">
              {/* Title */}
              <div className="text-center mb-10">
                <h2
                  className="text-3xl md:text-5xl font-bold"
                  style={{
                    textShadow: '0 0 30px hsla(191, 97%, 70%, 0.4)',
                    animation: 'fade-in-up 600ms ease-out',
                  }}
                >
                  Universe II: Contact
                </h2>
                <p className="mt-3 text-muted-foreground">Transmit across the cosmos</p>
              </div>

              {/* Constellation */}
              <div className="mb-10" style={{ animation: 'fade-in-up 800ms ease-out 200ms both' }}>
                <ConstellationSVG />
              </div>

              {/* Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {CONTACTS.map((contact, idx) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-5 rounded-xl bg-card/30 backdrop-blur-xl border border-border/30 transition-all duration-500 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    style={{
                      animation: `fade-in-up 600ms ease-out ${300 + idx * 100}ms both`,
                      willChange: 'transform',
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement
                      el.style.boxShadow = '0 0 30px hsla(265, 89%, 72%, 0.3)'
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement
                      el.style.boxShadow = 'none'
                    }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <ContactIcon type={contact.icon} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{contact.label}</p>
                      <p className="text-sm text-foreground truncate">{contact.value}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </a>
                ))}
              </div>

              {/* Navigation buttons */}
              <div className="flex justify-center gap-4 mt-12">
                <Button
                  onClick={() => warpTo(1)}
                  variant="outline"
                  className="border-border/50 text-muted-foreground hover:text-foreground hover:border-border transition-all duration-300"
                >
                  <RotateCcw className="mr-2 w-4 h-4" />
                  Projects
                </Button>
                <button
                  onClick={() => warpTo(3)}
                  className="relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 hover:scale-110"
                  style={{
                    background: 'radial-gradient(circle, hsla(265, 89%, 72%, 0.3) 0%, transparent 70%)',
                    boxShadow: '0 0 30px hsla(265, 89%, 72%, 0.3)',
                    animation: 'pulse-ring 3s ease-in-out infinite',
                  }}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary/20 border border-primary/40">
                    <ArrowRight className="w-5 h-5 text-primary" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===== DIMENSION 3: SKILLS & WORK ===== */}
        {currentDimension === 3 && (
          <div
            className="min-h-screen relative px-6 py-16 md:px-12 lg:px-20"
            style={{
              opacity: sectionVisible ? 1 : 0,
              transform: sectionVisible ? 'scale(1)' : 'scale(0.95)',
              transition: 'opacity 500ms ease-in-out, transform 500ms ease-in-out',
            }}
          >
            {/* Background particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={`p3-${i}`}
                  className="absolute rounded-full"
                  style={{
                    width: '2px',
                    height: '2px',
                    left: `${(i * 41 + 17) % 100}%`,
                    top: `${(i * 59 + 11) % 100}%`,
                    background: 'hsla(135, 94%, 60%, 0.3)',
                    animation: `star-twinkle ${3 + (i % 5)}s ease-in-out ${(i % 4)}s infinite`,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 max-w-6xl mx-auto">
              {/* Title */}
              <div className="text-center mb-12">
                <h2
                  className="text-3xl md:text-5xl font-bold"
                  style={{
                    textShadow: '0 0 30px hsla(135, 94%, 60%, 0.3)',
                    animation: 'fade-in-up 600ms ease-out',
                  }}
                >
                  Universe III: Skills & Experience
                </h2>
                <p className="mt-3 text-muted-foreground">Mastery forged across dimensions</p>
              </div>

              {/* Skills Section */}
              <div className="mb-20">
                <h3 className="text-xl font-semibold text-center mb-8 text-foreground/80">Skill Constellation</h3>

                {/* Desktop: Orbit visualization */}
                <div className="hidden md:flex justify-center mb-8">
                  <div className="relative" style={{ width: '500px', height: '500px' }}>
                    {/* Central orb */}
                    <div
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full flex items-center justify-center z-10"
                      style={{
                        background: 'radial-gradient(circle, hsla(265, 89%, 72%, 0.4) 0%, hsla(265, 89%, 72%, 0.1) 100%)',
                        boxShadow: '0 0 40px hsla(265, 89%, 72%, 0.3)',
                        animation: 'pulse-ring 4s ease-in-out infinite',
                      }}
                    >
                      <BrainCircuit className="w-8 h-8 text-primary" />
                    </div>

                    {/* Orbit tracks */}
                    {[120, 170, 220].map((r, i) => (
                      <div
                        key={`orbit-${i}`}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/20"
                        style={{ width: r * 2, height: r * 2 }}
                      />
                    ))}

                    {/* Skill planets */}
                    {SKILLS.map((skill, idx) => {
                      const orbitRadii = [120, 120, 170, 170, 220, 220, 170, 120]
                      const orbitRadius = orbitRadii[idx]
                      const duration = 15 + idx * 3
                      return (
                        <div
                          key={skill.name}
                          className="absolute left-1/2 top-1/2 cursor-pointer z-20"
                          style={{
                            width: 0,
                            height: 0,
                            animation: `orbit ${duration}s linear infinite`,
                            animationDelay: `-${idx * 2}s`,
                            ['--orbit-radius' as string]: `${orbitRadius}px`,
                            willChange: 'transform',
                          }}
                          onClick={() => setSelectedSkill(skill)}
                        >
                          <div
                            className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 hover:scale-125"
                            style={{
                              background: skill.color.replace('hsl(', 'hsla(').replace(')', ', 0.2)'),
                              color: skill.color,
                              border: `2px solid ${skill.color.replace('hsl(', 'hsla(').replace(')', ', 0.5)')}`,
                              boxShadow: `0 0 15px ${skill.color.replace('hsl(', 'hsla(').replace(')', ', 0.15)')}`,
                            }}
                          >
                            {skill.name.slice(0, 2)}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Mobile: Grid fallback */}
                <div className="md:hidden grid grid-cols-3 sm:grid-cols-4 gap-3 mb-8">
                  {SKILLS.map((skill) => (
                    <SkillPlanetCard key={skill.name} skill={skill} onClick={() => setSelectedSkill(skill)} />
                  ))}
                </div>

                {/* Skill name labels (desktop) */}
                <div className="hidden md:flex flex-wrap justify-center gap-3 mb-8">
                  {SKILLS.map((skill) => (
                    <button
                      key={`label-${skill.name}`}
                      onClick={() => setSelectedSkill(skill)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 hover:scale-110 cursor-pointer"
                      style={{
                        background: skill.color.replace('hsl(', 'hsla(').replace(')', ', 0.1)'),
                        color: skill.color,
                        border: `1px solid ${skill.color.replace('hsl(', 'hsla(').replace(')', ', 0.25)')}`,
                      }}
                    >
                      {skill.name}
                    </button>
                  ))}
                </div>

                {/* Selected skill detail */}
                {selectedSkill && (
                  <div
                    className="max-w-md mx-auto p-5 rounded-xl bg-card/40 backdrop-blur-xl border border-border/30"
                    style={{
                      animation: 'fade-in-up 400ms ease-out',
                      boxShadow: `0 0 30px ${selectedSkill.color.replace('hsl(', 'hsla(').replace(')', ', 0.1)')}`,
                    }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-lg font-semibold" style={{ color: selectedSkill.color }}>
                        {selectedSkill.name}
                      </h4>
                      <Badge
                        variant="outline"
                        className="text-xs"
                        style={{
                          borderColor: selectedSkill.color.replace('hsl(', 'hsla(').replace(')', ', 0.4)'),
                          color: selectedSkill.color,
                        }}
                      >
                        {selectedSkill.proficiency}%
                      </Badge>
                    </div>
                    <div className="w-full h-2 rounded-full bg-secondary/50 mb-3 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: `${selectedSkill.proficiency}%`,
                          background: `linear-gradient(90deg, ${selectedSkill.color}, ${selectedSkill.color.replace('hsl(', 'hsla(').replace(')', ', 0.6)')})`,
                          boxShadow: `0 0 10px ${selectedSkill.color.replace('hsl(', 'hsla(').replace(')', ', 0.3)')}`,
                        }}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedSkill.desc}</p>
                    <button
                      onClick={() => setSelectedSkill(null)}
                      className="mt-3 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>

              {/* Work Timeline */}
              <div>
                <h3 className="text-xl font-semibold text-center mb-10 text-foreground/80">Dimensional Timeline</h3>

                <div className="relative max-w-2xl mx-auto">
                  {/* Timeline line */}
                  <div
                    className="absolute left-4 md:left-8 top-0 bottom-0 w-px"
                    style={{
                      background: 'linear-gradient(to bottom, hsla(265, 89%, 72%, 0.5), hsla(191, 97%, 70%, 0.5), hsla(135, 94%, 60%, 0.5))',
                      boxShadow: '0 0 8px hsla(265, 89%, 72%, 0.3)',
                    }}
                  />

                  {TIMELINE.map((entry, idx) => {
                    const dotColors = [
                      { border: 'hsl(265, 89%, 72%)', bg: 'hsla(265, 89%, 72%, 0.3)', shadow: 'hsla(265, 89%, 72%, 0.4)' },
                      { border: 'hsl(191, 97%, 70%)', bg: 'hsla(191, 97%, 70%, 0.3)', shadow: 'hsla(191, 97%, 70%, 0.4)' },
                      { border: 'hsl(135, 94%, 60%)', bg: 'hsla(135, 94%, 60%, 0.3)', shadow: 'hsla(135, 94%, 60%, 0.4)' },
                    ]
                    const dc = dotColors[idx] ?? dotColors[0]
                    return (
                      <div
                        key={idx}
                        className="relative pl-12 md:pl-20 pb-12 last:pb-0"
                        style={{
                          animation: `fade-in-up 600ms ease-out ${idx * 200}ms both`,
                        }}
                      >
                        {/* Timeline dot */}
                        <div
                          className="absolute left-2.5 md:left-6 top-1 w-3 h-3 rounded-full border-2"
                          style={{
                            borderColor: dc.border,
                            background: dc.bg,
                            boxShadow: `0 0 10px ${dc.shadow}`,
                          }}
                        />

                        <div
                          className="p-5 rounded-xl bg-card/30 backdrop-blur-xl border border-border/30 transition-all duration-300 hover:border-border/50"
                          style={{
                            animation: 'float 8s ease-in-out infinite',
                            animationDelay: `${idx * 2}s`,
                          }}
                        >
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <h4 className="text-base font-semibold text-foreground">{entry.role}</h4>
                            <Badge variant="outline" className="text-xs">
                              {entry.period}
                            </Badge>
                          </div>
                          <p className="text-sm text-primary mb-3">@ {entry.company}</p>
                          <ul className="space-y-1.5">
                            {entry.achievements.map((ach, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                <Zap className="w-3 h-3 mt-1 text-accent flex-shrink-0" />
                                <span>{ach}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Return Portal */}
              <div className="flex justify-center mt-16">
                <Button
                  onClick={() => warpTo(0)}
                  variant="outline"
                  className="border-primary/50 text-primary hover:bg-primary/10 hover:border-primary transition-all duration-500 px-8 py-3"
                  style={{ boxShadow: '0 0 20px hsla(265, 89%, 72%, 0.2)' }}
                >
                  <RotateCcw className="mr-2 w-4 h-4" />
                  Return to Singularity
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ===== SAMPLE DATA OVERLAY ===== */}
        {showSampleData && currentDimension > 0 && (
          <div
            className="fixed bottom-24 left-6 right-6 md:left-auto md:right-6 md:w-96 z-30 p-4 rounded-xl bg-card/80 backdrop-blur-xl border border-border/50"
            style={{
              animation: 'fade-in-up 400ms ease-out',
              boxShadow: '0 0 30px hsla(265, 89%, 72%, 0.15)',
            }}
          >
            <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Sample AI Response
            </h4>
            <div className="text-sm text-foreground/80 mb-3 leading-relaxed">
              {renderMarkdown(SAMPLE_CONTENT.content)}
            </div>
            <div className="flex gap-2">
              <Badge variant="secondary" className="text-xs">
                {SAMPLE_CONTENT.content_type.replace(/_/g, ' ')}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {SAMPLE_CONTENT.tone}
              </Badge>
            </div>
          </div>
        )}

        {/* ===== AGENT STATUS ===== */}
        <div className="fixed bottom-5 left-5 z-30">
          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-card/60 backdrop-blur-xl border border-border/50 text-xs">
            <Activity className="w-3 h-3 text-muted-foreground" />
            <span className="text-muted-foreground">Portfolio Content Assistant</span>
            <span
              className={cn(
                'w-2 h-2 rounded-full',
                activeAgentId ? 'bg-accent animate-pulse' : 'bg-muted-foreground/40'
              )}
            />
          </div>
        </div>
      </div>
    </ErrorBoundary>
  )
}
