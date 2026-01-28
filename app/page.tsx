'use client';

import React, { useState, useEffect } from 'react';
import { Terminal, Server, Code, GitBranch, Database, Cloud, Cpu, Activity, ChevronRight, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';

export default function DevOpsPortfolio() {
  const [activeSection, setActiveSection] = useState('about');
  const [terminalText, setTerminalText] = useState('');
  const [systemMetrics, setSystemMetrics] = useState({
    cpu: 0,
    memory: 0,
    uptime: 0
  });

  const fullCommand = '> Initializing portfolio system...';
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullCommand.length) {
        setTerminalText(fullCommand.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics({
        cpu: Math.floor(Math.random() * 30) + 20,
        memory: Math.floor(Math.random() * 20) + 60,
        uptime: Date.now()
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const projects = [
    {
      name: 'BridgeTalk',
      tech: ['Next.js', 'NestJS', 'MongoDB', 'AWS S3', 'Docker Swarm', 'Unity'],
      description: 'AI-powered conversational content platform with structured chat experiences, knowledge files, and session orchestration',
      metrics: { uptime: '99.8%', latency: '<200ms', 'cost savings': '25%' }
    },
    {
      name: 'LuckyBox',
      tech: ['Unity', 'Docker Swarm', 'QR Systems', 'Real-time Backend'],
      description: 'Interactive reward kiosk & mobile system supporting 25,000+ QR scans per event with <1s claim flow',
      metrics: { 'claim time': '<1s', 'tracking': '100%', 'setup time': '4hrs' }
    },
    {
      name: 'BridgeX Infrastructure',
      tech: ['AWS', 'Docker Swarm', 'Nginx', 'PostgreSQL', 'MongoDB', 'CI/CD'],
      description: 'Production platform foundation standardizing deployment/operations across 12+ services',
      metrics: { uptime: '99.9%', 'deploy time': '8min', 'CPU savings': '35%' }
    },
    {
      name: 'AI Studio / Dream Fragment',
      tech: ['Gemini', 'Stable Diffusion', 'FastAPI', 'Queue Systems'],
      description: 'AI media generation pipeline producing 40,000+ images/month with cost optimization',
      metrics: { 'images/mo': '40K+', 'gen time': '9s', 'cost savings': '25%' }
    },
    {
      name: 'Real-time Multiplayer Game Server',
      tech: ['NestJS', 'Socket.IO', 'Redis', 'WebSockets'],
      description: 'Room/queue/turn management with event broadcasting achieving ultra-low latency',
      metrics: { latency: '<80ms', reliability: '99.99%', desyncs: '0' }
    },
    {
      name: 'Visual Programming System',
      tech: ['Next.js', 'Node.js', 'MongoDB', 'DAG Editor'],
      description: 'Node-based flow creation with dependency-based execution, reducing flow creation time by 10x',
      metrics: { 'time saved': '200hrs/mo', flows: '1000+', 'speedup': '10x' }
    }
  ];

  const skills = {
    'Backend': ['NestJS', 'Node.js', 'TypeScript', 'Java/Spring Boot', 'FastAPI', 'Python'],
    'Real-time': ['Socket.IO', 'WebSockets', 'Redis', 'Queue Systems', 'Event-driven'],
    'Database': ['PostgreSQL', 'MongoDB', 'MySQL/MariaDB', 'TypeORM', 'Prisma'],
    'Cloud/DevOps': ['AWS (EC2/S3/ECR)', 'Docker Swarm', 'Nginx', 'CI/CD', 'CloudWatch'],
    'AI/LLM': ['OpenAI API', 'RAG Pipelines', 'Multi-Agent', 'Structured Output', 'Gemini'],
    'Frontend': ['Next.js', 'React', 'Admin Dashboards', 'Component Systems'],
    'Additional': ['Unity Integration', 'Encryption at Rest', 'AES-256-GCM', 'QR Systems']
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono relative overflow-hidden">
      {/* Animated grid background */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'gridMove 20s linear infinite'
        }}></div>
      </div>

      {/* Scanline effect */}
      <div className="fixed inset-0 pointer-events-none opacity-10 z-50" style={{
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(34, 197, 94, 0.1) 2px, rgba(34, 197, 94, 0.1) 4px)',
        animation: 'scanline 8s linear infinite'
      }}></div>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        @keyframes scanline {
          0% { transform: translateY(0); }
          100% { transform: translateY(100%); }
        }
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .animate-fadeInUp { animation: fadeInUp 0.6s ease-out forwards; }
        .stagger-1 { animation-delay: 0.1s; opacity: 0; }
        .stagger-2 { animation-delay: 0.2s; opacity: 0; }
        .stagger-3 { animation-delay: 0.3s; opacity: 0; }
        .stagger-4 { animation-delay: 0.4s; opacity: 0; }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {/* Header with terminal aesthetics */}
        <header className="border-2 border-green-500 p-6 mb-8 bg-black/80 backdrop-blur animate-fadeInUp">
          <div className="flex items-center gap-2 mb-4 text-green-300">
            <Terminal size={16} />
            <span className="text-xs">[root@portfolio ~]$</span>
          </div>
          <h1 className="text-5xl font-bold mb-2 tracking-tight">
            <span className="text-green-400">Alban Landry MOUNGALA</span>
            {/* <span className="text-green-500 ml-2 text-3xl">_</span> */}
          </h1>
          <p className="text-xl text-green-500 mb-4">Senior Backend & AI Platform Engineer</p>
          <p className="text-sm text-green-400/80">6+ Years | Real-time Systems • LLM Products • AWS/Docker</p>
          <div className="font-mono text-sm text-green-400">
            {terminalText}<span className="animate-[blink_1s_infinite]">█</span>
          </div>
        </header>

        {/* System status bar */}
        <div className="grid grid-cols-3 gap-4 mb-8 animate-fadeInUp stagger-1">
          <div className="border border-green-500/50 p-4 bg-black/60 backdrop-blur hover:border-green-400 transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <Cpu size={16} className="text-green-400" />
              <span className="text-xs text-green-300">CPU USAGE</span>
            </div>
            <div className="text-2xl font-bold">{systemMetrics.cpu}%</div>
            <div className="mt-2 h-1 bg-green-900 rounded overflow-hidden">
              <div 
                className="h-full bg-green-400 transition-all duration-500"
                style={{ width: `${systemMetrics.cpu}%` }}
              ></div>
            </div>
          </div>
          
          <div className="border border-green-500/50 p-4 bg-black/60 backdrop-blur hover:border-green-400 transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <Activity size={16} className="text-green-400" />
              <span className="text-xs text-green-300">MEMORY</span>
            </div>
            <div className="text-2xl font-bold">{systemMetrics.memory}%</div>
            <div className="mt-2 h-1 bg-green-900 rounded overflow-hidden">
              <div 
                className="h-full bg-green-400 transition-all duration-500"
                style={{ width: `${systemMetrics.memory}%` }}
              ></div>
            </div>
          </div>
          
          <div className="border border-green-500/50 p-4 bg-black/60 backdrop-blur hover:border-green-400 transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <Server size={16} className="text-green-400" />
              <span className="text-xs text-green-300">STATUS</span>
            </div>
            <div className="text-2xl font-bold flex items-center gap-2">
              ONLINE
              <span className="w-3 h-3 bg-green-400 rounded-full animate-[pulse_2s_infinite]"></span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex gap-4 mb-8 animate-fadeInUp stagger-2 flex-wrap">
          {['about', 'projects', 'skills', 'expertise', 'contact'].map((section) => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`px-6 py-3 border-2 transition-all text-sm font-bold uppercase tracking-wider ${
                activeSection === section
                  ? 'border-green-400 bg-green-400 text-black'
                  : 'border-green-500/50 hover:border-green-400 hover:bg-green-400/10'
              }`}
            >
              {section}
            </button>
          ))}
        </nav>

        {/* About Section */}
        {activeSection === 'about' && (
          <section className="border-2 border-green-500/50 p-8 bg-black/60 backdrop-blur animate-fadeInUp stagger-3">
            <div className="flex items-center gap-3 mb-6">
              <Code className="text-green-400" />
              <h2 className="text-3xl font-bold">$ whoami</h2>
            </div>
            <div className="space-y-4 text-green-300 leading-relaxed">
              <p className="text-lg">
                <span className="text-green-400">&gt;</span> Senior Backend & AI Platform Engineer with 6+ years building production-grade 
                platforms combining backend systems and AI capabilities, prioritizing reliability, latency, cost efficiency, 
                and developer productivity.
              </p>
              <p className="text-lg">
                <span className="text-green-400">&gt;</span> Core expertise in real-time infrastructure (WebSocket/Redis), cloud-native 
                operations (AWS, Docker), and AI systems (RAG, multi-agent workflows, streaming responses).
              </p>
              <p className="text-lg">
                <span className="text-green-400">&gt;</span> Specialized in scalable backend architecture with clear service/module/schema 
                contracts, safe LLM feature rollouts with validation and guardrails, and operational stability through monitoring, 
                incident response, and zero-downtime deployments.
              </p>
              <p className="text-lg text-green-400/80">
                <span className="text-green-400">&gt;</span> Based in South Korea • F-2 Visa • Fluent in English/French, 
                Business-level Korean
              </p>
            </div>
          </section>
        )}

        {/* Projects Section */}
        {activeSection === 'projects' && (
          <section className="space-y-6 animate-fadeInUp stagger-3">
            <div className="flex items-center gap-3 mb-6">
              <GitBranch className="text-green-400" />
              <h2 className="text-3xl font-bold">$ git log --projects</h2>
            </div>
            {projects.map((project, index) => (
              <div 
                key={index}
                className="border-2 border-green-500/50 p-6 bg-black/60 backdrop-blur hover:border-green-400 hover:bg-green-400/5 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold group-hover:text-green-300 transition-colors">
                    {project.name}
                  </h3>
                  <ExternalLink size={20} className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-green-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 border border-green-500/50 text-xs bg-green-500/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-green-500/30">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key}>
                      <span className="text-green-500 text-xs uppercase">{key}: </span>
                      <span className="text-green-400 font-bold">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Skills Section */}
        {activeSection === 'skills' && (
          <section className="animate-fadeInUp stagger-3">
            <div className="flex items-center gap-3 mb-6">
              <Database className="text-green-400" />
              <h2 className="text-3xl font-bold">$ cat skills.json</h2>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {Object.entries(skills).map(([category, items], index) => (
                <div 
                  key={category}
                  className="border-2 border-green-500/50 p-6 bg-black/60 backdrop-blur hover:border-green-400 transition-all"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <ChevronRight size={16} className="text-green-400" />
                    <h3 className="text-xl font-bold text-green-400">{category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, i) => (
                      <span 
                        key={i}
                        className="px-3 py-2 border border-green-500/50 text-sm hover:bg-green-400 hover:text-black transition-all cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Expertise Section */}
        {activeSection === 'expertise' && (
          <section className="animate-fadeInUp stagger-3">
            <div className="flex items-center gap-3 mb-6">
              <Activity className="text-green-400" />
              <h2 className="text-3xl font-bold">$ cat engineering-principles.txt</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-2 border-green-500/50 p-6 bg-black/60 backdrop-blur hover:border-green-400 transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <ChevronRight size={16} className="text-green-400" />
                  <h3 className="text-xl font-bold text-green-400">Ownership-Driven Development</h3>
                </div>
                <ul className="space-y-2 text-green-300 text-sm">
                  <li><span className="text-green-400">→</span> Goal alignment & interface contracts</li>
                  <li><span className="text-green-400">→</span> Incremental rollouts with observability</li>
                  <li><span className="text-green-400">→</span> Production monitoring & ops hardening</li>
                </ul>
              </div>

              <div className="border-2 border-green-500/50 p-6 bg-black/60 backdrop-blur hover:border-green-400 transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <ChevronRight size={16} className="text-green-400" />
                  <h3 className="text-xl font-bold text-green-400">Engineering Fundamentals</h3>
                </div>
                <ul className="space-y-2 text-green-300 text-sm">
                  <li><span className="text-green-400">→</span> Testing, CI/CD & migration discipline</li>
                  <li><span className="text-green-400">→</span> Version-controlled schemas</li>
                  <li><span className="text-green-400">→</span> Structured logging & observability</li>
                </ul>
              </div>

              <div className="border-2 border-green-500/50 p-6 bg-black/60 backdrop-blur hover:border-green-400 transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <ChevronRight size={16} className="text-green-400" />
                  <h3 className="text-xl font-bold text-green-400">Production Mindset</h3>
                </div>
                <ul className="space-y-2 text-green-300 text-sm">
                  <li><span className="text-green-400">→</span> Timeouts, retries & idempotency</li>
                  <li><span className="text-green-400">→</span> Backpressure handling & dashboards</li>
                  <li><span className="text-green-400">→</span> Rollback plans & zero-downtime deploys</li>
                </ul>
              </div>

              <div className="border-2 border-green-500/50 p-6 bg-black/60 backdrop-blur hover:border-green-400 transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <ChevronRight size={16} className="text-green-400" />
                  <h3 className="text-xl font-bold text-green-400">AI Reliability</h3>
                </div>
                <ul className="space-y-2 text-green-300 text-sm">
                  <li><span className="text-green-400">→</span> Validation & structured outputs</li>
                  <li><span className="text-green-400">→</span> Cost control & guardrails</li>
                  <li><span className="text-green-400">→</span> Prompt versioning & monitoring</li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Contact Section */}
        {activeSection === 'contact' && (
          <section className="border-2 border-green-500/50 p-8 bg-black/60 backdrop-blur animate-fadeInUp stagger-3">
            <div className="flex items-center gap-3 mb-6">
              <Cloud className="text-green-400" />
              <h2 className="text-3xl font-bold">$ curl -X GET /contact</h2>
            </div>
            <div className="space-y-6">
              <p className="text-green-300 text-lg mb-8">
                Open to opportunities in Backend / Platform / AI Product Engineering (NestJS/TypeScript, AWS, Real-time, LLM-based systems).
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <a 
                  href="mailto:malbanjunior@gmail.com"
                  className="flex items-center gap-3 p-4 border-2 border-green-500/50 hover:border-green-400 hover:bg-green-400/10 transition-all group"
                >
                  <Mail className="text-green-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <div className="text-xs text-green-500 uppercase">Email</div>
                    <div className="text-sm">malbanjunior@gmail.com</div>
                  </div>
                </a>
                <a 
                  href="https://github.com/albanlandry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 border-2 border-green-500/50 hover:border-green-400 hover:bg-green-400/10 transition-all group"
                >
                  <Github className="text-green-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <div className="text-xs text-green-500 uppercase">GitHub</div>
                    <div className="text-sm">@albanlandry</div>
                  </div>
                </a>
                <a 
                  href="https://linkedin.com/in/alban-landry-moungala-430503105"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 border-2 border-green-500/50 hover:border-green-400 hover:bg-green-400/10 transition-all group"
                >
                  <Linkedin className="text-green-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <div className="text-xs text-green-500 uppercase">LinkedIn</div>
                    <div className="text-sm">Alban Landry</div>
                  </div>
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t-2 border-green-500/30 text-center text-green-500 text-sm animate-fadeInUp stagger-4">
          <p>© 2026 ALBAN LANDRY | Built with Next.js, React & Tailwind CSS</p>
          <p className="mt-2">System uptime: 99.9% | Last deployment: {new Date().toISOString().split('T')[0]}</p>
        </footer>
      </div>
    </div>
  );
}
