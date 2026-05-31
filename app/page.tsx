"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  Globe,
  Award,
  Linkedin,
  MessageSquare,
  Send,
  Sun,
  Moon,
  Calendar,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Code2,
  Terminal,
  Compass,
  Check,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  BadgeAlert,
  PlaneTakeoff,
  User,
  Heart,
  Download,
  Printer,
  TrendingUp,
  Target,
  Sliders,
  Volume2,
  Play
} from "lucide-react";

// Canvas reactive particle engine
const ParticleBackground = ({ isDark }: { isDark: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
    }> = [];

    const numParticles = 65;
    const colors = isDark
      ? [
          "rgba(99, 102, 241, 0.4)", // Indigo
          "rgba(168, 85, 247, 0.4)", // Purple
          "rgba(59, 130, 246, 0.4)", // Blue
          "rgba(251, 113, 133, 0.4)", // Rose
        ]
      : [
          "rgba(99, 102, 241, 0.2)",
          "rgba(168, 85, 247, 0.2)",
          "rgba(59, 130, 246, 0.2)",
          "rgba(251, 113, 133, 0.2)",
        ];

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw and update particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0 || p.x > width) p.speedX *= -1;
        if (p.y < 0 || p.y > height) p.speedY *= -1;
      });

      // Draw connecting elastic lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const lineAlpha = (1 - dist / 130) * 0.12;
            ctx.strokeStyle = isDark
              ? `rgba(168, 85, 247, ${lineAlpha})`
              : `rgba(99, 102, 241, ${lineAlpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

// CountUpValue helper component for premium dashboard-like statistics
const CountUpValue = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1500; // 1.5 seconds animation time

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    window.requestAnimationFrame(step);
  }, [value]);

  return <span>{count}{suffix}</span>;
};

// Bilingual dictionary
const dict = {
  es: {
    nav: {
      profile: "Mi Hoja de Vida",
      tabs: {
        home: "Inicio",
        portfolio: "Portafolio",
        resume: "Experiencia",
        contact: "Contacto",
        aichat: "Entrevista IA",
      },
    },
    hero: {
      tag: "Comunicador social // Marketing // Desarrollador Web",
      title1: "Ethan",
      title2: "Saltos",
      sub: "Fusiono la comunicación social persuasiva, el marketing digital estratégico y el desarrollo de software premium para crear experiencias interactivas de alta conversión que catapultan marcas internacionales.",
      relocate: "🌎 Disponible para mudanza internacional / reubicación inmediata",
      tokyoBadge: "📍 Actualmente viajando (Disponible inmediato)",
      ctaPortfolio: "Explorar Portafolio",
      ctaContact: "Hablemos hoy",
      ctaAI: "Preguntar a Sofía AI",
      ctaResume: "Descargar CV (PDF)",
    },
    badge: {
      available: "Conectar en WhatsApp",
      active: "Activo",
    },
    about: {
      title: "Sobre Mí",
      heading: "Uniendo Código, Comunicación & Estrategia",
      text1: "Ecuatoriano con amplia trayectoria internacional. Actualmente me encuentro viajando, pero estoy disponible de forma inmediata para liderar o incorporarme a proyectos estratégicos globales, habiendo liderado exitosamente campañas y plataformas para gigantes como Snapchat, Spark AR (Meta) y Mercari Japón.",
      text2: "Mi enfoque combina la optimización móvil, velocidad extrema, posicionamiento SEO integral en Google y narrativa publicitaria audaz para convertir simples visitas en clientes de alta fidelidad.",
      attitudeTitle: "Mi Filosofía Profesional",
      attitudeDesc: "Responsable, Capaz y Eficaz. Abocado al aprendizaje continuo, motivador nato de equipos y solucionador ágil ante retos complejos.",
      radar: {
        title: "Dominio de Idiomas",
        spanish: "Español (Nativo)",
        english: "Inglés (Avanzado)",
        japanese: "Japonés (Avanzado - Ex-residente en Tokio)",
        german: "Alemán (Intermedio)",
      },
    },
    stats: {
      snap: "Miembros dirigidos en Snap Inc.",
      webCount: "Plataformas Web Creadas",
      langs: "Idiomas Hablados",
      reloc: "Disposición de Mudanza",
      relocVal: "100%",
    },
    portfolio: {
      title: "Proyectos Destacados",
      subtitle: "Portafolio de Creaciones Digitales",
      desc: "He conceptualizado, desarrollado, optimizado para SEO y gestionado la presencia digital de los sistemas representativos a continuación. Haz clic para interactuar directamente con ellos:",
      visit: "Visitar Proyecto",
      seo: "Optimización SEO y Contenidos",
      roles: {
        dev: "Desarrollo Completo",
        design: "Diseño UX/UI",
        seo: "SEO Integrado & Tráfico",
        admin: "Gestión de Contenidos",
      },
    },
    experience: {
      title: "Experiencia Profesional",
      subtitle: "Empresas líderes con alcance global",
      roles: {
        mercari: {
          title: "Coordinador de Marketing — Mercari Japón (Tokio, 2024 - 2026)",
          p1: "Coordiné campañas de marketing creativo, branding local e influencer outreach para el mercado tecnológico de Tokio.",
          p2: "Lideré un equipo dinámico de 5 personas garantizando una identidad visual cohesiva e incremento de engagement.",
        },
        snap: {
          title: "Director de Marketing Influencer Latam — Snap Inc. (USA / Latam, 2020 - 2023)",
          p1: "Dirigí estrategias de adquisición de mercado a través de contenidos virales y creadores emblemáticos para Snapchat.",
          p2: "Líder a cargo de un equipo multidisciplinario de 33 analistas, redactores, guionistas y estrategas creativos.",
        },
        spark: {
          title: "Comunicador Social — Spark AR / Meta (USA, 2021 - 2022)",
          p1: "Gestioné proyectos de comunicación digital y seminarios interactivos para la comunidad global de creadores de Realidad Aumentada de Meta.",
          p2: "Implementación de herramientas de optimización y guías de adaptación de marca.",
        },
        vogue: {
          title: "Analista de Marketing — Vogue USA (Proyecto Final, 2022 - 2023)",
          p1: "Análisis estratégico del comportamiento del consumidor de moda y estructuración de campañas adaptables para audiencias jóvenes.",
        },
      },
      skillsTitle: "Herramientas & Habilidades Técnicas",
    },
    education: {
      title: "Educación y Honores",
      columbia: "Columbia University New York",
      columbiaDegree: "Graduado Universitario en Comunicación y Ciencias Sociales (Beca Académica Obtenida)",
      harvard: "Harvard University",
      harvardCourses: "Certificaciones en Comunicación Social y Marketing Digital de Vanguardia",
      nextu: "Next U Academy",
      nextuCert: "Certificaciones Avanzadas en Diseño Gráfico & Presencia Web Digital",
      judicial: "Proyecto Judicial Criminología y Criminalística",
      judicialCert: "Certificación en Ciencias Forenses, Psicología Legal, Medicina Forense y Criminalística de Campo",
      goalsTitle: "Metas Importantes Alcanzadas",
      goalsList: [
        "Obtener Beca del 100% en Columbia University, New York.",
        "Ser seleccionado para entrevistas competitivas corporativas en Amazon.",
        "Ingresar a roles directivos en gigantes tecnológicos globales como Snapchat a temprana edad.",
        "Liderar proyectos y colaboración directa con el ecosistema Spark AR de Meta.",
      ],
    },
    contact: {
      title: "Iniciemos un Proyecto",
      desc: "Contáctame de inmediato a mis líneas directas alrededor del mundo o envíame un mensaje codificado aquí. Responderé en cuestión de minutos.",
      phoneJapan: "Línea Principal Japón (WhatsApp)",
      phoneColombia: "Línea Colombia (WhatsApp)",
      phoneEcuador: "Línea Ecuador (Solo Llamadas)",
      email: "Correo Electrónico",
      form: {
        name: "Tu Nombre",
        email: "Tu Correo Electrónico",
        msg: "Mensaje u Oferta de Empleo",
        send: "Enviar mensaje",
        sending: "Procesando transmisión...",
      },
      sentSuccess: "¡Mensaje en órbita transmitido con éxito!",
      sentDesc: "Gracias por ponerte en contacto. Se ha simulado un despegue interactivo de datos. Me comunicaré contigo de inmediato a tu correo.",
    },
    chatbot: {
      title: "Sofía (Asistente IA de Ethan)",
      welcome: "¡Hola! Soy Sofía, el doble digital interactivo y Asistente IA de Ethan Saltos. Estoy entrenada de manera experta con todo su currículum y logros en Marketing, Comunicación Social y Desarrollo de Software. Pregúntame lo que quieras. ¿Por qué deberías contratar a Ethan?",
      loading: "Consultando registros de Ethan y procesando respuesta...",
      placeholder: "Pregúntame algo sobre Ethan (Ej: ¿Por qué deberíamos contratarlo?)...",
      suggested: "Sugerencias directas de entrevista:",
      prompt1: "¿Cuáles son sus habilidades de desarrollo?",
      prompt2: "Háblame de su experiencia internacional",
      prompt3: "¿Tiene disposición de mudarse?",
    },
  },
  en: {
    nav: {
      profile: "My Resume",
      tabs: {
        home: "Home",
        portfolio: "Portfolio",
        resume: "Experience",
        contact: "Contact",
        aichat: "AI Interview",
      },
    },
    hero: {
      tag: "Social Communicator // Marketing // Web Developer",
      title1: "Ethan",
      title2: "Saltos",
      sub: "I fuse persuasive social communication, strategic digital marketing, and premium web development to architect and scale high-performance interactive portals of global influence.",
      relocate: "🌎 Available for international relocation / immediate deployment",
      tokyoBadge: "📍 Currently traveling (Available immediately)",
      ctaPortfolio: "View Portfolio",
      ctaContact: "Get in Touch",
      ctaAI: "Query Sofía AI",
      ctaResume: "Download CV (PDF)",
    },
    badge: {
      available: "Connect on WhatsApp",
      active: "Active",
    },
    about: {
      title: "About Me",
      heading: "Bridging Communication, Tech & Strategy",
      text1: "Ecuadorian professional with a deep international footprint. Currently, I am traveling but remain immediately available for global opportunities or roles. Previously, I have led high-end strategic campaigns and platforms for leaders like Snapchat, Spark AR (Meta), and Mercari Japan.",
      text2: "My methodology combines mobile-first high precision, ultra responsive speed, robust technical SEO blueprints, and creative brand copywriting to maximize customer conversion.",
      attitudeTitle: "My Professional Ethics",
      attitudeDesc: "Responsible, Capable, and Effective. Enthusiastic learner, collaborative team builder, and quick troubleshooter for complex challenges.",
      radar: {
        title: "Language Fluency",
        spanish: "Spanish (Native)",
        english: "English (Advanced / Fluent)",
        japanese: "Japanese (Advanced - Ex-Tokyo resident)",
        german: "German (Intermediate)",
      },
    },
    stats: {
      snap: "Professionals Led at Snap Inc.",
      webCount: "Web Properties Created",
      langs: "Languages Spoken",
      reloc: "Relocation Availability",
      relocVal: "100%",
    },
    portfolio: {
      title: "Featured Works",
      subtitle: "My Web Creations, SEO & Content Catalog",
      desc: "I conceptualized, structured, and implemented complete SEO optimization & CMS management for the following portals. Click on any of them to view live:",
      visit: "Visit Live Site",
      seo: "SEO & Content Optimizations",
      roles: {
        dev: "Full-stack Coding",
        design: "UX/UI Design",
        seo: "Advanced SEO & Traffic",
        admin: "Content Management",
      },
    },
    experience: {
      title: "Career History",
      subtitle: "Global brands and highly ambitious teams",
      roles: {
        mercari: {
          title: "Marketing Coordinator — Mercari Japan (Tokyo, 2024 - 2026)",
          p1: "Coordinated creative visual positioning, brand identity, and influencer scaling for the tech scene in Tokyo.",
          p2: "Managed a highly collaborative local marketing core team of 5 people.",
        },
        snap: {
          title: "Influencer Marketing Director Latam — Snap Inc. (USA / Latam, 2020 - 2023)",
          p1: "Directed marketing deployment and acquisition strategies through viral content campaigns and premier creators.",
          p2: "Commanded a multi-disciplinary team of 33 professionals including growth analysts, content designers, and copywriters.",
        },
        spark: {
          title: "Social Communicator — Spark AR / Meta (USA, 2021 - 2022)",
          p1: "Managed developer relations, interactive web seminars, and resources for Meta's global Augmented Reality designer network.",
          p2: "Launched localized toolkits, documentation, and promotional webinars.",
        },
        vogue: {
          title: "Marketing Analyst — Vogue USA (Capstone Project, 2022 - 2023)",
          p1: "Formulated data-driven market evaluations and targeted digital campaigns for high-fashion alignment with Gen-Z.",
        },
      },
      skillsTitle: "Technical Skills & Toolsets",
    },
    education: {
      title: "Education & Distinctions",
      columbia: "Columbia University New York",
      columbiaDegree: "University Graduate in Communication and Social Sciences (Full Scholarship Recipient)",
      harvard: "Harvard University",
      harvardCourses: "Postgrad Certificates in Advanced Social Communication & High-Impact Digital Marketing",
      nextu: "Next U Academy",
      nextuCert: "Professional Certifications in Graphic Arts, Layouting, and Responsive Portals",
      judicial: "Proyecto Judicial Criminología y Criminalística",
      judicialCert: "Board Certification in Forensic Sciences, Legal Psychiatry, and Forensic Pathology",
      goalsTitle: "Key Milestone Achievements",
      goalsList: [
        "Secured a 100% Academic Merit Scholarship to Columbia University, NYC.",
        "Invited to final-round selective interviews with Amazon.",
        "Earned prestigious executive management positions at major US tech giants like Snap Inc.",
        "Collaborated directly with Meta's developer advocate frameworks.",
      ],
    },
    contact: {
      title: "Let's Kick off a Project",
      desc: "Reach out to me directly at my global telephone lines, or transmit a message inside this interactive layout. I will follow up in a flash.",
      phoneJapan: "Main Line Japan (WhatsApp)",
      phoneColombia: "Colombia Line (WhatsApp)",
      phoneEcuador: "Ecuador Line (Direct Only)",
      email: "Secure Email Address",
      form: {
        name: "Your Name",
        email: "Your Private Email",
        msg: "Job Offer or Project Outline",
        send: "Send message",
        sending: "Transmitting payload...",
      },
      sentSuccess: "Message safely launched into orbit!",
      sentDesc: "Your submission was fully dispatched. A realistic paper plane data loop took off. I'll reach back to you via email very shortly.",
    },
    chatbot: {
      title: "Sofía (Ethan's AI Assistant)",
      welcome: "Hi! I am Sofía, Ethan's interactive digital twin and AI assistant. I am fully trained on his credentials, global experience, and technical skill set in Marketing, Communication, and Full Stack Web Development. Ask me anything—such as why Ethan would be an immediate asset to your team!",
      loading: "Scanning Ethan's records and thinking...",
      placeholder: "Ask me anything about Ethan (Eg: Why should we hire him?)...",
      suggested: "Instant recruiter interview shortcuts:",
      prompt1: "What are his core development skills?",
      prompt2: "Tell me about his international roles",
      prompt3: "Is he willing to relocate?",
    },
  },
  jp: {
    nav: {
      profile: "自己紹介",
      tabs: {
        home: "ホーム",
        portfolio: "ポートフォリオ",
        resume: "職務経歴",
        contact: "お問い合わせ",
        aichat: "AI面接官",
      },
    },
    hero: {
      tag: "社会コミュニケーター // マーケティング // Webデベロッパー",
      title1: "Ethan",
      title2: "Saltos",
      sub: "説得力のあるコミュニケーション、戦略的なデジタルマーケティング、そして高品質なWeb開発を融合させ、グローバルレベルで高コンバージョンのインタラクティブなデジタル体験を構築します。",
      relocate: "🌎 海外勤務可能 / 即座の移転対応可",
      tokyoBadge: "📍 現在旅行中 (即対応可能)",
      ctaPortfolio: "ポートフォリオを見る",
      ctaContact: "今すぐ話す",
      ctaAI: "ソフィアAIに質問する",
      ctaResume: "履歴書 (PDF) のダウンロード",
    },
    badge: {
      available: "WhatsAppで連絡する",
      active: "アクティブ",
    },
    about: {
      title: "自己紹介",
      heading: "コード、コミュニケーション、戦略の融合",
      text1: "豊富なグローバル実績を持つエクアドル人。現在は旅行中ですが、グローバルプロジェクトへの参画や即時稼働が可能です。これまでにSnapchat、Spark AR (Meta)、メルカリ日本などの大手プラットフォームで、数々の戦略的なキャンペーンや製品開発を成功に導いてきました。",
      text2: "私のパッションはマーケティングに留まりません。モバイルファーストの精密なコーディング、極めて高速な表示、包括的なGoogle SEO、そして心に響くブランドストーリーテリングを融合し、単純なアクセスを確実な高いコンバージョンへと導きます。",
      attitudeTitle: "プロフェッショナルとしての哲学",
      attitudeDesc: "「責任、能力、効率（Responsable, Capaz y Eficaz）」。継続的な学習に努め、チームにインスピレーションを与え、複雑な課題に対してもアジリティを持ってトラブルシューティングを推進します。",
      radar: {
        title: "語学力",
        spanish: "スペイン語 (母国語)",
        english: "英語 (上級 / 流暢)",
        japanese: "日本語 (上級 - 東京での在住・勤務実績あり)",
        german: "ドイツ語 (中級)",
      },
    },
    stats: {
      snap: "Snap Inc.にて率いたメンバー",
      webCount: "開発したWebサイト数",
      langs: "話せる言語",
      reloc: "移転への対応力",
      relocVal: "100%",
    },
    portfolio: {
      title: "注目のプロジェクト",
      subtitle: "Web開発、SEO、コンテンツの実績",
      desc: "以下の代表的なシステムの企画、開発、SEO最適化、デジタルコンテンツ管理を手掛けてきました。クリックすると直接体験できます：",
      visit: "プロジェクトを訪問",
      seo: "SEOおよびコンテンツ最適化",
      roles: {
        dev: "フルスタック開発",
        design: "UI/UXデザイン",
        seo: "統合SEO & トラフィック向上",
        admin: "コンテンツ管理",
      },
    },
    experience: {
      title: "職務経歴",
      subtitle: "グローバルなトップ企業での実績",
      roles: {
        mercari: {
          title: "マーケティングコーディネーター — メルカリ日本 (東京, 2024 - 2026)",
          p1: "東京のテック市場において、クリエイティブマーケティング、ローカルブランディング、インフルエンサー開拓をコーディネート。",
          p2: "5人のダイナミックなチームを率い、一貫したビジュアル構築とエンゲージメント向上を達成しました。",
        },
        snap: {
          title: "インフルエンサーマーケティングディレクター Latam — Snap Inc. (米国 / 中南米, 2020 - 2023)",
          p1: "Snapchatのバイラルコンテンツキャンペーンやブランド構築を通じた、マーケット獲得戦略を指揮。",
          p2: "グロースアナリスト、ライター、シナリオライター、クリエイティブストラテジストなど33名の多分野チームを指揮。",
        },
        spark: {
          title: "デジタルコミュニケーター — Spark AR / Meta (米国, 2021 - 2022)",
          p1: "MetaのグローバルARクリエイターコミュニティ向けに、デジタルコミュニケーションプロジェクトやインタラクティブなWebセミナーを管理。",
          p2: "ブランドに適合した最適化ツールやローカライズされたガイドブック、教育コンテンツの提供。",
        },
        vogue: {
          title: "マーケティングアナリスト — Vogue USA (ファイナルプロジェクト, 2022 - 2023)",
          p1: "ファッションにおける消費者行動の戦略分析を策定し、Z世代をターゲットにした柔軟なデジタルキャンペーンを展開。",
        },
      },
      skillsTitle: "スキル & テクニカルツール",
    },
    education: {
      title: "学歴および受賞歴",
      columbia: "コロンビア大学（ニューヨーク）",
      columbiaDegree: "コミュニケーションおよび社会科学専攻 卒業（学術奨学金受給）",
      harvard: "ハーバード大学",
      harvardCourses: "最先端デジタルマーケティング＆ソーシャルコミュニケーション課程 修了",
      nextu: "Next U アカデミー",
      nextuCert: "グラフィックデザイン＆レスポンシブWebデザイン 上級認証",
      judicial: "司法プロジェクト 犯罪学・臨床鑑定科学",
      judicialCert: "法科学、法医学、精神心理鑑定、現場検証科学に関する専門認証取得",
      goalsTitle: "達成した主な重要マイルストーン",
      goalsList: [
        "ニューヨークのコロンビア大学にて100%学術メリット奨学金を受給。",
        "Amazonの競争力の高い面接選考に選抜される。",
        "若い年齢でSnap Inc.などの米国大手テクノロジー企業でエグゼクティブディレクター職を拝命。",
        "MetaのSpark AR開発チームとの直接的な連携とプロジェクト主導。",
      ],
    },
    contact: {
      title: "プロジェクトを始めましょう",
      desc: "日本またはグローバルな直通番号、もしくは以下のフォームからのお問い合わせにすぐに返信いたします。数分以内での対応が可能です。",
      phoneJapan: "日本代表電話 (WhatsApp)",
      phoneColombia: "コロンビア電話 (WhatsApp)",
      phoneEcuador: "エクアドル電話 (通話のみ)",
      email: "メールアドレス",
      form: {
        name: "お名前",
        email: "メールアドレス",
        msg: "メッセージまたは採用オファー",
        send: "メッセージを送信",
        sending: "データを送信中...",
      },
      sentSuccess: "メッセージが正常に送信されました！",
      sentDesc: "お問い合わせありがとうございます。データの送信がシミュレートされました。ご入力いただいたアドレス宛てにすぐに返信いたします。",
    },
    chatbot: {
      title: "ソフィア (EthanのAIアシスタント)",
      welcome: "こんにちは！イーサンのデジタルツイン・AIアシスタントのソフィア（Sofía）です。彼のマーケティング、社会コミュニケーション、フルスタックWeb開発の実績と職務経歴を詳細に学習しています。イーサンを採用するメリットや開発スキル、海外移転への対応力など、何でもお気軽にご質問ください！",
      loading: "イーサンのデータベースをスキャン・思考中...",
      placeholder: "イーサンについて質問する（例：彼を採用すべき理由は何ですか？）...",
      suggested: "クイック面接アクション:",
      prompt1: "テクニカルおよびソフトウェアのスキルは何ですか？",
      prompt2: "国際的な実績について教えてください",
      prompt3: "海外移転や出張は可能ですか？",
    },
  },
};

const InteractiveCreativeLab = ({ lang, isDark }: { lang: "es" | "en" | "jp"; isDark: boolean }) => {
  // AR customizer states
  const [contrast, setContrast] = useState(130);
  const [hueRotate, setHueRotate] = useState(180);
  const [saturate, setSaturate] = useState(200);
  const [blur, setBlur] = useState(0);
  const [dividerPos, setDividerPos] = useState(50);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Audio state
  const [activeFrequencyName, setActiveFrequencyName] = useState<string | null>(null);
  const [synthType, setSynthType] = useState<OscillatorType>("sine");

  const i18n = {
    es: {
      arTitle: "AR Lens & Filtro Creativo Hub",
      arSub: "Controla en tiempo real los filtros que impulsan campañas en redes. Compara el filtro AR (derecha) versus el original (izquierda) deslizando horizontalmente o subiendo tu propia foto.",
      contrast: "Contraste",
      hue: "Rotación de Matiz (AR)",
      saturate: "Saturación",
      blur: "Difuminado",
      presets: "Filtros Preestablecidos AR",
      original: "Original",
      filtered: "Filtro AR Activo",
      uploadDrop: "Sube tu foto (.png/.jpg) o arrástrala aquí para ver el efecto",
      removeBtn: "Restablecer original",
      synthTitle: "Synth-Wave Sound Lab",
      synthSub: "Dado el historial de Ethan en Snap y Meta diseñando experiencias sensoriales, toca o haz clic en los pads para sintetizar frecuencias espacuales reales.",
      pulseWave: "Modulador Alternativo",
      waveType: "Tipología de Oscilador",
      nowPlaying: "Sintetizando ahora",
      activeLabel: "Pulsar para reproducir nota"
    },
    en: {
      arTitle: "AR Lens & Creative Filter Hub",
      arSub: "Control real-time image filters scaling social campaigns. Compare the custom AR filter (right) vs the original photo (left) by dragging the overlay, or upload your own.",
      contrast: "Contrast",
      hue: "Hue Rotation (AR)",
      saturate: "Saturation",
      blur: "Blur Density",
      presets: "Interactive AR Presets",
      original: "Original",
      filtered: "Active AR Filter",
      uploadDrop: "Upload your photo (.png/.jpg) or drag & drop here to apply filter",
      removeBtn: "Reset original",
      synthTitle: "Synth-Wave Sound Lab",
      synthSub: "Given Ethan's Spark AR and Snap Inc background, interact with live synth keys to synthesize real space frequency signals directly via Web Audio.",
      pulseWave: "Alternate Modulator",
      waveType: "Oscillator Blueprint",
      nowPlaying: "Synthesizing live",
      activeLabel: "Tap pad to play tone"
    },
    jp: {
      arTitle: "ARレンズ＆クリエイティブフィルター・ハブ",
      arSub: "SNSキャンペーンを想定したリアルタイム画質フィルター。スライダーをドラッグする、またはご自身の写真をアップロードしてカスタムARとオリジナルを比較検討できます。",
      contrast: "コントラスト",
      hue: "色相の回転 (AR)",
      saturate: "彩度",
      blur: "ぼかし密度",
      presets: "ARフィルター プリセット",
      original: "オリジナル",
      filtered: "AR適用後",
      uploadDrop: "ここに写真をアップロード、またはドラッグ＆ドロップしてフィルター適用",
      removeBtn: "オリジナルに戻す",
      synthTitle: "シンセサイザー・サウンド・ラボ",
      synthSub: "AR・メディア効果の開発者としての経験。タップまたはクリックしてWeb Audioオシレーターからリアルタイムに温かみのあるレトロサウンドを生成します。",
      pulseWave: "代替変調器",
      waveType: "発振器の波形設計",
      nowPlaying: "シンセ合成中",
      activeLabel: "タップして鳴らす"
    }
  };

  const curr = i18n[lang] || i18n.es;

  // Preset apply helpers
  const applyPreset = (preset: "meta" | "snap" | "mercari" | "swiss") => {
    if (preset === "meta") {
      setContrast(140);
      setHueRotate(190);
      setSaturate(220);
      setBlur(0);
    } else if (preset === "snap") {
      setContrast(160);
      setHueRotate(310);
      setSaturate(240);
      setBlur(1);
    } else if (preset === "mercari") {
      setContrast(115);
      setHueRotate(45);
      setSaturate(85);
      setBlur(0);
    } else if (preset === "swiss") {
      setContrast(160);
      setHueRotate(0);
      setSaturate(0);
      setBlur(0);
    }
  };

  // Play Web Audio frequency
  const playFrequency = (hz: number, name: string) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = synthType;
      osc.frequency.setValueAtTime(hz, ctx.currentTime);
      
      // Warm volumetric ramping envelope
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.2);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 1.2);
      
      setActiveFrequencyName(`${name} (${hz}Hz)`);
      setTimeout(() => {
        setActiveFrequencyName(null);
      }, 1000);
    } catch (e) {
      console.warn("Audio Context interaction blocked or unsupported", e);
    }
  };

  // Sound pads
  const soundPads = [
    { hz: 261.63, name: "Spark Echo (C4)", color: "from-blue-500 to-cyan-500" },
    { hz: 329.63, name: "Snap Wave (E4)", color: "from-indigo-500 to-purple-500" },
    { hz: 392.00, name: "Mercari Synth (G4)", color: "from-pink-500 to-rose-500" },
    { hz: 493.88, name: "Tokyo Bloom (B4)", color: "from-amber-500 to-purple-600" },
  ];

  // Drag and drop image helpers
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUploadedImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUploadedImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const imageSrc = uploadedImage || "/Filtro.PNG";

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-12 mb-8">
      {/* CARD 1: Filters AR Comparative Playground */}
      <div className={`p-6 rounded-3xl border flex flex-col justify-between text-left ${
        isDark ? "bg-slate-900/40 border-slate-850" : "bg-slate-50 border-slate-150"
      }`}>
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-indigo-400" />
            <h4 className="font-bold text-lg tracking-tight">
              {curr.arTitle}
            </h4>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            {curr.arSub}
          </p>

          {/* Preset Buttons & Upload Trigger */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                {curr.presets}
              </span>
              {uploadedImage && (
                <button
                  onClick={() => {
                    setUploadedImage(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="px-2 py-0.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[9px] font-bold font-mono transition-all cursor-pointer border border-red-500/20"
                >
                  ✕ {curr.removeBtn}
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => applyPreset("snap")}
                className="px-2.5 py-1 rounded bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 text-[10px] font-bold font-mono border border-yellow-500/20 transition-all cursor-pointer"
              >
                👻 SNAP CYBER
              </button>
              <button
                onClick={() => applyPreset("meta")}
                className="px-2.5 py-1 rounded bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-[10px] font-bold font-mono border border-indigo-500/20 transition-all cursor-pointer"
              >
                🌌 META SPARK NEON
              </button>
              <button
                onClick={() => applyPreset("mercari")}
                className="px-2.5 py-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[10px] font-bold font-mono border border-red-500/20 transition-all cursor-pointer"
              >
                🔴 MERCARI RED
              </button>
              <button
                onClick={() => applyPreset("swiss")}
                className="px-2.5 py-1 rounded bg-slate-500/10 hover:bg-slate-500/20 text-slate-400 text-[10px] font-bold font-mono border border-slate-500/20 transition-all cursor-pointer"
              >
                🇨🇭 SWISS MONO
              </button>
            </div>
          </div>

          {/* Interactive Drag & Drop Area */}
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border border-dashed rounded-xl p-3 text-center transition-all cursor-pointer ${
              isDragging 
                ? "border-indigo-500 bg-indigo-500/10" 
                : isDark 
                  ? "border-slate-800 hover:border-slate-700 bg-slate-950/20" 
                  : "border-slate-200 hover:border-slate-300 bg-slate-100/30"
            }`}
          >
            <input 
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <div className="flex items-center justify-center space-x-2 text-slate-400 text-[10px]">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>{curr.uploadDrop}</span>
            </div>
          </div>

          {/* Interactive Split Screen Live Preview */}
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-700/20 select-none h-48 bg-slate-950">
            {/* Filtered Image Background */}
            <div className="absolute inset-0 z-0">
              <img
                src={imageSrc}
                alt="Tokyo Neon Street AR View"
                className="w-full h-full object-cover select-none"
                style={{
                  filter: `contrast(${contrast}%) hue-rotate(${hueRotate}deg) saturate(${saturate}%) blur(${blur}px)`
                }}
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-indigo-600/80 backdrop-blur-md border border-indigo-400/20 text-[9px] font-bold font-mono text-white tracking-widest uppercase shadow">
                {curr.filtered}
              </span>
            </div>

            {/* Original Image Mask Overlay (Split) */}
            <div
              className="absolute inset-y-0 left-0 z-10 border-r-2 border-white pointer-events-none overflow-hidden"
              style={{ width: `${dividerPos}%` }}
            >
              <div className="absolute inset-x-y w-[400px] h-[192px] sm:w-[500px] relative">
                <img
                  src={imageSrc}
                  alt="Tokyo Neon Street Original View"
                  className="absolute inset-0 w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="absolute bottom-2.5 left-3 px-2 py-0.5 rounded bg-slate-900/80 backdrop-blur-md border border-slate-800 text-[9px] font-bold font-mono text-slate-300 tracking-widest uppercase">
                {curr.original}
              </span>
            </div>

            {/* Dual Slider Arrow Handle */}
            <div
              className="absolute inset-y-0 z-20 pointer-events-none flex flex-col justify-center items-center"
              style={{ left: `${dividerPos}%` }}
            >
              <div className="w-7 h-7 -ml-3.5 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-2xl border border-indigo-500 shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
              </div>
            </div>

            {/* Range Overlay to control dividerPos */}
            <input
              type="range"
              min="0"
              max="100"
              value={dividerPos}
              onChange={(e) => setDividerPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-25"
            />
          </div>
        </div>

        {/* CSS Controls */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 mt-4 text-xs font-mono">
          <div>
            <label className="text-slate-400 flex items-center justify-between text-[10px] mb-1">
              <span>{curr.hue}</span>
              <span className="text-indigo-400 font-bold">{hueRotate}°</span>
            </label>
            <input
              type="range"
              min="0"
              max="360"
              value={hueRotate}
              onChange={(e) => setHueRotate(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
          <div>
            <label className="text-slate-400 flex items-center justify-between text-[10px] mb-1">
              <span>{curr.saturate}</span>
              <span className="text-indigo-400 font-bold">{saturate}%</span>
            </label>
            <input
              type="range"
              min="50"
              max="250"
              value={saturate}
              onChange={(e) => setSaturate(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
          <div>
            <label className="text-slate-400 flex items-center justify-between text-[10px] mb-1">
              <span>{curr.contrast}</span>
              <span className="text-indigo-400 font-bold">{contrast}%</span>
            </label>
            <input
              type="range"
              min="70"
              max="200"
              value={contrast}
              onChange={(e) => setContrast(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
          <div>
            <label className="text-slate-400 flex items-center justify-between text-[10px] mb-1">
              <span>{curr.blur}</span>
              <span className="text-indigo-400 font-bold">{blur}px</span>
            </label>
            <input
              type="range"
              min="0"
              max="5"
              step="1"
              value={blur}
              onChange={(e) => setBlur(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* CARD 2: Interactive Soundwave Synth Lab */}
      <div className={`p-6 rounded-3xl border flex flex-col justify-between text-left ${
        isDark ? "bg-slate-900/40 border-slate-850" : "bg-slate-50 border-slate-150"
      }`}>
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Volume2 className="w-5 h-5 text-indigo-400" />
            <h4 className="font-bold text-lg tracking-tight">
              {curr.synthTitle}
            </h4>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            {curr.synthSub}
          </p>

          {/* Synth waveforms selector */}
          <div className="pt-1.5">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
              {curr.waveType}
            </span>
            <div className="grid grid-cols-4 gap-1.5 text-[10px] font-mono font-bold">
              {["sine", "triangle", "square", "sawtooth"].map((type) => (
                <button
                  key={type}
                  onClick={() => setSynthType(type as OscillatorType)}
                  className={`px-1.5 py-1 rounded text-center cursor-pointer transition-colors border ${
                    synthType === type
                      ? isDark
                        ? "bg-indigo-600/30 border-indigo-500 text-indigo-300"
                        : "bg-indigo-100 border-indigo-400 text-indigo-700"
                      : isDark
                      ? "bg-slate-950 border-slate-850 text-slate-400 hover:text-white"
                      : "bg-white border-slate-205 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {type.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Sounds pads list */}
          <div className="space-y-2">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
              {curr.activeLabel}
            </span>
            <div className="grid grid-cols-2 gap-3.5">
              {soundPads.map((pad) => (
                <button
                  key={pad.name}
                  onClick={() => playFrequency(pad.hz, pad.name)}
                  className={`relative p-3 rounded-2xl border text-left overflow-hidden cursor-pointer shadow group flex items-center space-x-2.5 transition-all active:scale-95 ${
                    isDark
                      ? "bg-slate-950 border-slate-850 hover:border-indigo-500/40"
                      : "bg-white border-slate-200 hover:border-indigo-400/40"
                  }`}
                >
                  <div className={`w-3.5 h-3.5 rounded-full bg-gradient-to-r ${pad.color} shrink-0 shadow-lg group-hover:scale-110 transition-transform`} />
                  <div className="truncate text-left">
                    <span className={`block text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                      {pad.name.split(" ")[0]}
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 block">
                      {pad.name.split(" ")[1]} ({pad.hz}Hz)
                    </span>
                  </div>
                  <Play className="w-3 h-3 text-slate-400 group-hover:text-indigo-400 absolute right-3 opacity-30 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive sound status / frequency visual wave lines */}
        <div className={`mt-6 p-3.5 rounded-xl border flex items-center justify-between font-mono text-xs ${
          isDark ? "bg-slate-950/70 border-slate-850 text-slate-350" : "bg-white border-slate-150 text-slate-700"
        }`}>
          <div className="flex items-center space-x-2 truncate">
            {activeFrequencyName ? (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse block shrink-0" />
                <span className="truncate">
                  {curr.nowPlaying}: <strong className="text-emerald-400 font-bold">{activeFrequencyName}</strong>
                </span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-slate-500 block shrink-0 animate-pulse" />
                <span className="text-slate-500">
                  {lang === "es" ? "Synth en reposo. Haz click en una nota ⚡" : lang === "en" ? "Synth idle. Tap a note ⚡" : "シンセ待機中。パッドを押してください ⚡"}
                </span>
              </>
            )}
          </div>
          {/* Decorative mini reactive scale animations */}
          <div className="flex items-end space-x-0.5 h-4 shrink-0">
            {[...Array(6)].map((_, i) => (
              <span
                key={i}
                className={`w-0.5 rounded-full bg-indigo-500 inline-block transition-all`}
                style={{
                  height: activeFrequencyName ? `${((i * 3) % 12) + 4}px` : "2px",
                  animationName: activeFrequencyName ? "bounce" : "none",
                  animationDuration: "0.6s",
                  animationIterationCount: "infinite",
                  animationDirection: "alternate",
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Page() {
  const [lang, setLang] = useState<"es" | "en" | "jp">("es");
  const [isDark, setIsDark] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>("home");
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [portfolioSort, setPortfolioSort] = useState<"date" | "tech">("date");

  const handleDownloadPDF = () => {
    setPdfGenerating(true);
    setTimeout(() => {
      setPdfGenerating(false);
      const link = document.createElement("a");
      link.href = "/CV Descarga.pdf";
      link.download = "CV-Ethan-Saltos.pdf";
      link.click();
    }, 800);
  };

  const [isIntroActive, setIsIntroActive] = useState(true);
  const [introPercent, setIntroPercent] = useState(0);

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("ethan_intro_seen");
    if (hasSeenIntro) {
      setTimeout(() => {
        setIsIntroActive(false);
      }, 0);
      return;
    }

    const interval = setInterval(() => {
      setIntroPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsIntroActive(false);
            sessionStorage.setItem("ethan_intro_seen", "true");
          }, 330);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 5;
        return next > 100 ? 100 : next;
      });
    }, 35);

    return () => clearInterval(interval);
  }, []);

  // Persistent language and theme settings
  useEffect(() => {
    const savedLang = localStorage.getItem("ethan_lang");
    const savedTheme = localStorage.getItem("ethan_theme");
    setTimeout(() => {
      if (savedLang === "es" || savedLang === "en" || savedLang === "jp") {
        setLang(savedLang as "es" | "en" | "jp");
      }
      if (savedTheme !== null) {
        setIsDark(savedTheme === "dark");
      }
    }, 0);
  }, []);

  const selectLanguage = (nextLang: "es" | "en" | "jp") => {
    setLang(nextLang);
    localStorage.setItem("ethan_lang", nextLang);

    // Synchronously adjust model greeting to match chosen language if untouched
    setChatMessages((prev) => {
      if (prev.length === 1 && prev[0].role === "model") {
        return [
          {
            role: "model",
            content: dict[nextLang].chatbot.welcome,
          },
        ];
      }
      return prev;
    });
  };

  const toggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    localStorage.setItem("ethan_theme", nextTheme ? "dark" : "light");
  };

  const current = dict[lang];

  // Contact form submission states
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSending(true);
    // Simulate interactive particle launch and data flight
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      setFormState({ name: "", email: "", message: "" });
    }, 1800);
  };

  // AI Assistant Chatbot States
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      role: "model",
      content: "¡Hola! Soy el asistente inteligente de Ethan. ¿Quieres saber sobre su experiencia técnica, proyectos anteriores, o dónde está viajando ahora mismo?",
    },
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [isFloatingChatOpen, setIsFloatingChatOpen] = useState(false);

  // Sync initial welcome message if user shifts language before chatting
  useEffect(() => {
    if (chatMessages.length === 1 && chatMessages[0].role === "model") {
      setChatMessages([
        {
          role: "model",
          content: dict[lang].chatbot.welcome,
        },
      ]);
    }
  }, [lang]);

  const [selectedDesign, setSelectedDesign] = useState<number | null>(null);
  const [showAIFloater, setShowAIFloater] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowAIFloater(true);
      } else {
        setShowAIFloater(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-scroll chat log
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isChatLoading]);

  const sendChatMessage = async (msgText: string) => {
    if (!msgText.trim() || isChatLoading) return;

    const updated = [...chatMessages, { role: "user", content: msgText }];
    setChatMessages(updated);
    setChatInput("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated }),
      });

      const data = await response.json();
      if (data.reply) {
        setChatMessages([
          ...updated,
          { role: "model", content: data.reply },
        ]);
      } else {
        setChatMessages([
          ...updated,
          {
            role: "model",
            content:
              lang === "es"
                ? "Disculpa, no logré sintonizar el servidor de respuesta. ¿Quieres que intentes de nuevo?"
                : lang === "en"
                ? "Excuse me, I couldn't reach the response terminal. Would you like to try again?"
                : "申し訳ありません。サーバーに接続できませんでした。もう一度お試しいただけますか？",
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      setChatMessages([
        ...updated,
        {
          role: "model",
          content:
            lang === "es"
              ? "Upps, error de transmisión de red. Por favor revisa la conexión."
              : lang === "en"
              ? "Oops, network transmission fault. Please verify connection."
              : "接続エラーが発生しました。ネットワーク接続を確認してください。",
        },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Portfolio items data
  const portfolioItems = [
    {
      title: "Soluciones IA - Sofía Bot",
      url: "https://sofia.saltos.dev",
      tags: ["AI SaaS Engine", "Next.js 15 App Router", "Gemini API Pro", "Automated CRM Flow"],
      descEs: "Suite integrada de automatización y atención al cliente premium impulsada por Inteligencia Artificial. Cuenta con enrutamiento semántico avanzado, análisis de sentimientos en tiempo real e integraciones fluidas con CRM.",
      descEn: "Advanced AI SaaS Operations & Customer Automation assistant suite. Tailored with context-aware semantic routing pipelines, real-time sentiment telemetry, and seamless WhatsApp/CRM connectors.",
      descJp: "最先端のAI自動アシスタントおよび顧客関係管理（CRM）運用ツール。次世代の文章認識、感情のリアルタイム分析、およびチャットチャネル全般のインテグレーションを実現します。",
      id: "port-premium",
      date: "2026-03",
      category: "Development",
    },
    {
      title: "Playayparaíso",
      url: "https://playaparaiso.com.ec",
      tags: ["Directorio Turístico", "Hotelería Premium", "WordPress CMS", "SEO Extremo"],
      descEs: "Lujoso portal turístico de la costa del Pacífico. Cuenta con optimizaciones de carga ultrarrápida, SEO internacional avanzado y un imponente estructurado para captar viajeros internacionales.",
      descEn: "Premium coastal tourism resort catalog. Architected with extremely low latencies, high-performance structured media, and customized SEO tactics to appeal to global tourists.",
      descJp: "太平洋沿岸の豪華な観光ポータル。超高速ロードの最適化、高度な国際SEO、グローバル旅行者を惹きつける魅力的な情報構成を備えています。",
      id: "port-1",
      date: "2025-08",
      category: "SEO",
    },
    {
      title: "Hacienda El Paraíso",
      url: "https://haciendaelparaiso.com.ec",
      tags: ["Ecommerce Agro", "UX/UI Design", "SEO local Ecuador", "CMS Web"],
      descEs: "Catálogo e identidad visual de hacienda y experiencias de campo. Integración de galerías, reservas fluidas y posicionamiento web especializado con keywords de turismo rural.",
      descEn: "Interactive landing page and visual catalog for local farm products. Features direct-to-whatsapp inquiries, premium gallery layout, and responsive rural-keywords map positions.",
      descJp: "農園の製品カタログおよび田舎体験のビジュアルアイデンティティ。ギャラリーの統合、シームレスな予約、グリーンツーリズム関連キーワードに特化したSEO対策を施しています。",
      id: "port-5",
      date: "2024-11",
      category: "Design",
    },
    {
      title: "Pakto Legal Net",
      url: "https://paktolegal.net",
      tags: ["Bufete de Abogados", "Next.js Web", "Legal Marketing", "OLED Dark Mode"],
      descEs: "Sofisticada plataforma web para firma legal internacional. Diseño sobrio corporativo, con foco en captación de leads empresariales y estructura SEO impecable.",
      descEn: "State-of-the-art legal services corporate website. Styled with high-contrast corporate typography, strict layout structures, and SEO setups to attract business clients.",
      descJp: "国際法律事務所向けの洗練されたWebプラットフォーム。ビジネスリードの獲得に焦点を当て、厳格なデザイン設計と完璧なSEO構成を兼ね備えた企業向けサイト。",
      id: "port-7",
      date: "2025-12",
      category: "Development",
    },
    {
      title: "Herrería Pistone",
      url: "https://herreriapistone.com",
      tags: ["Arquitectura e Hierro", "Diseño Minimalista", "Tráfico Google", "Portfolio Artístico"],
      descEs: "Espacio web que rinde homenaje al diseño artesanal en hierro de alta gama. Filtro de colecciones interactivas, sliders adaptados y estrategias de marketing visual local.",
      descEn: "Custom digital arts gallery for luxury iron craftsmanship. Designed with lightweight modern grids, responsive video showcase, and custom marketing pipelines.",
      descJp: "高級アイアン手工芸デザインを称えるデジタル展示スペース。コレクションのインタラクティブ・フィルタリング、レスポンシブなスライダー、ローカルなビジュアルマーケティング戦略を導入。",
      id: "port-2",
      date: "2024-05",
      category: "Design",
    },
    {
      title: "Herrería Tienda Nube",
      url: "https://herreriapistone.mitiendanube.com",
      tags: ["Tienda Online Nube", "Pasarela de Pago", "Marketing de Producto", "Diseño Mobile-First"],
      descEs: "E-commerce altamente optimizado para el despacho comercial nacional de productos de diseño. Experiencia de checkout inmediata, cupones dinámicos de compra y vinculación publicitaria social.",
      descEn: "High-conversion online retail store for design artifacts. Includes full responsive checkout systems, dynamic cart managers, and deep social media pixel analytics.",
      descJp: "鉄製品の国内配送に高度に最適化されたEコマース。シームレスなチェックアウト体験、動的なクーポン発行、SNS広告連携機能を完備。",
      id: "port-3",
      date: "2024-08",
      category: "Development",
    },
    {
      title: "El Paraíso Info",
      url: "https://www.elparaiso.info",
      tags: ["Directorio Local", "Infomarketing", "Optimización Core Web", "Branding"],
      descEs: "Portal concentrador de guías de viaje regionales y recomendador turístico número uno, impulsando el volumen de turismo local y posicionamiento orgánico en Google.",
      descEn: "Local travels directory index representing primary country options. Built to scale search ranks exponentially with fluid responsive information menus.",
      descJp: "地域旅行ガイドを集約した地元No.1 of 観光案内サイト。有機的なGoogle検索順位の向上と、地域社会の活性化を強力にバックアップします。",
      id: "port-4",
      date: "2025-04",
      category: "SEO",
    },
    {
      title: "Eco Resort El Paraíso",
      url: "https://elparaisoecoresort.com",
      tags: ["Eco-Turismo", "Reserva Interactiva", "SEO de Contenido", "Multilingüe"],
      descEs: "Sitio especializado para reservas directas en centro ecológico de vanguardia. Interfaz inmersiva de contacto, diseño altamente sensorial y optimización de velocidad premium.",
      descEn: "Immersive ecological luxury booking platform. Configured with highly visual cards, sensory layouts, and extremely fast responsive elements.",
      descJp: "最先端エコリゾートの直接予約専用サイト。没入型のコンタクトインターフェース、感覚に訴えかける優れたUI/UX、最高峰 of 表示速度を実現しています。",
      id: "port-6",
      date: "2025-01",
      category: "Design",
    },
  ];

  const graphicDesigns = [
    {
      id: 1,
      titleEs: "Estrategia Snapchat AR Lenses",
      titleEn: "Snapchat AR Lenses Campaign",
      titleJp: "Snapchat AR レンズ・キャンペーン",
      tools: "Lens Studio, Blender, Photoshop",
      categoryEs: "Filtros & Realidad Aumentada",
      categoryEn: "Filters & Augmented Reality",
      categoryJp: "フィルター＆AR",
      descEs: "Filtros interactivos de realidad aumentada diseñados para la captación masiva de usuarios jóvenes en LATAM. Lograron más de 12 millones de interacciones orgánicas.",
      descEn: "Branded interactive AR lenses engineered for massive viral adoption among young demographic profiles, driving more than 12M organic impressions.",
      descJp: "中南米の若年層向けにバイラル拡散を狙って企画・開発されたAR(拡張現実)フィルター。計1200万回以上のオーガニックインタラクションを記録。",
      image: "/Snapchat.PNG",
      titleEs: "Campaña de Educación UNICEF",
      titleEn: "UNICEF Outreach Campaigns",
      titleJp: "UNICEF 教育啓発キャンペーン",
      tools: "Illustrator, InDesign",
      categoryEs: "Diseño Social & Editorial",
      categoryEn: "Social & Editorial Design",
      categoryJp: "ソーシャル＆エディトリアルデザイン",
      descEs: "Gigas de recursos visuales y posters educativos de alto impacto para la concienciación e inclusión de niños necesitados en regiones desfavorecidas.",
      descEn: "Designed impactful vector illustrations and social infographics aimed at humanitarian support, educational transparency, and child welfare.",
      descJp: "経済的に恵まれない地域の子供たちに向けた教育啓発・ソーシャルインクルージョンポスター。高インパクトなベクター素材とインフォグラフィックを設計。",
      image: "/Unicef.PNG",
      year: "2023",
    },
    {
      id: 3,
      titleEs: "メルカリ日本 Tokyoscapes",
      titleEn: "Mercari Tokyo Cultural Posters",
      titleJp: "メルカリ日本 ポスターシリーズ",
      tools: "Lightroom, Photoshop",
      categoryEs: "Publicidad & Street Culture",
      categoryEn: "Advertising & Street Culture",
      categoryJp: "広告・ストリートカルチャー",
      descEs: "Colección de carteles publicitarios locales de gran formato que combinan fotografía urbana de Tokio con cuadrículas de diseño minimalista de herencia suiza.",
      descEn: "Large-scale urban billboards fusing modern Tokyo street photography grids with absolute Swiss minimalist graphic layouts to target local shoppers.",
      descJp: "東京のストリートスナップとスイス・スタイル(グリッドシステム)のミニマリズム印刷レイアウトを融和させた、大規模な屋内・街頭広告ポスター広告。",
      image: "/Tokyo.PNG",
      year: "2025",
    },
    {
      id: 4,
      titleEs: "Branding Hacienda El Paraíso",
      titleEn: "El Paraíso Corporate Rebrand",
      titleJp: "農園 El Paraíso リブランディング",
      tools: "Illustrator, Figma",
      categoryEs: "Identidad & Packaging",
      categoryEn: "Identity & Packaging",
      categoryJp: "アイデンティティ＆パッケージング",
      descEs: "Rediseño completo de la identidad corporativa y embalaje premium para productos agrícolas ecológicos, enfocados en un mercado gourmet exigente.",
      descEn: "Complete corporate identity redesign including gourmet logo marks, eco-friendly container typography packaging, and online brand guidelines.",
      descJp: "エコフレンドリーな農産物を取り扱うこだわり農園のコーポレートアイデンティティ設計。ロゴ刻印、オーガニック梱包資材等のプレミアムリブランディング。",
      image: "/Hacienda.PNG",
      year: "2024",
    },
    {
      id: 5,
      titleEs: "Motion Graphics LATAM",
      titleEn: "LATAM Motion Graphics Reels",
      titleJp: "LATAM モーショングラフィックス",
      tools: "After Effects, Premiere Pro",
      categoryEs: "Motion & Video Editing",
      categoryEn: "Motion & Video Editing",
      categoryJp: "モーション＆ビデオ編集",
      descEs: "Piezas de motion graphics para campañas digitales en Latinoamérica. Animaciones vectoriales, intros corporativos y reels de marca para plataformas sociales.",
      descEn: "Motion graphics pieces for digital campaigns across Latin America. Vector animations, corporate intros and brand reels designed for social media platforms.",
      descJp: "ラテンアメリカのデジタルキャンペーン向けモーショングラフィックス制作。ベクターアニメーション、コーポレートイントロ、SNS向けブランドリール。",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
      year: "2023",
    },
    {
      id: 6,
      titleEs: "Tipografía & Lettering Editorial",
      titleEn: "Editorial Typography & Lettering",
      titleJp: "エディトリアル・タイポグラフィ",
      tools: "Illustrator, Glyphs",
      categoryEs: "Tipografía & Lettering",
      categoryEn: "Typography & Lettering",
      categoryJp: "タイポグラフィ＆レタリング",
      descEs: "Diseño tipográfico editorial de alto nivel para publicaciones impresas y digitales. Lettering personalizado, sistemas de fuentes y jerarquías visuales premium.",
      descEn: "High-end editorial typography for print and digital publications. Custom lettering systems, type hierarchies, and bespoke font pairing for premium brand voices.",
      descJp: "印刷・デジタル出版向けのハイエンド・エディトリアルタイポグラフィ。カスタムレタリング、書体システム、プレミアムブランド向けフォントペアリング設計。",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
      year: "2024",
    },
    {
      id: 7,
      titleEs: "Ilustración Digital & Concept Art",
      titleEn: "Digital Illustration & Concept Art",
      titleJp: "デジタルイラスト＆コンセプトアート",
      tools: "Procreate, Photoshop",
      categoryEs: "Ilustración & Arte Digital",
      categoryEn: "Illustration & Digital Art",
      categoryJp: "イラスト＆デジタルアート",
      descEs: "Ilustraciones digitales originales con enfoque en concept art para marcas y campañas creativas. Personajes, escenarios y composiciones visuales de alto detalle.",
      descEn: "Original digital illustrations focused on concept art for brands and creative campaigns. Characters, environments and high-detail visual compositions.",
      descJp: "ブランドやクリエイティブキャンペーン向けのオリジナルデジタルイラスト。キャラクター、環境、高精細ビジュアルコンポジションのコンセプトアート制作。",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
      year: "2025",
    },
    {
      id: 8,
      titleEs: "Social Media Visual Kit",
      titleEn: "Social Media Visual Kits",
      titleJp: "ソーシャルメディア・ビジュアルキット",
      tools: "Figma, Photoshop, Canva Pro",
      categoryEs: "Redes Sociales & Contenido",
      categoryEn: "Social Media & Content",
      categoryJp: "SNS＆コンテンツデザイン",
      descEs: "Sistemas visuales completos para redes sociales: paletas de color, plantillas de posts, stories, covers y elementos gráficos consistentes para marcas digitales.",
      descEn: "Complete visual systems for social networks: color palettes, post templates, stories, covers, and consistent graphic elements for digital brand identities.",
      descJp: "SNS向け完全ビジュアルシステム：カラーパレット、投稿テンプレート、ストーリーズ、カバー、デジタルブランドアイデンティティ向けグラフィック素材。",
      image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=800&q=80",
      year: "2025",
    },
  ];

  const skillBadges = [
    "HTML5 / CSS3",
    "JavaScript ES6",
    "Tailwind CSS",
    "Next.js / React",
    "SEO Avanzado",
    "Optimización Google",
    "Gestor de Contenidos (CMS)",
    "Meta Spark AR",
    "Snapchat Lens Studio",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe Premiere",
    "Dirección Creativa",
    "Influencer Marketing",
    "Negociación de contratos",
    "Gestión de Equipos (33+ personas)",
    "CRM de Campañas",
    "Redacción Publicitaria",
    "Planificación Analítica",
    "WordPress",
  ];

  return (
    <div
      id="main-scroller"
      className={`min-h-screen relative overflow-x-hidden transition-colors duration-700 w-full font-sans selection:bg-indigo-500 selection:text-white ${
        isDark
          ? "bg-slate-950 text-slate-100"
          : "bg-slate-50 text-slate-800"
      }`}
    >
      {/* Intro Editorial Screen Loader */}
      <AnimatePresence>
        {isIntroActive && (
          <motion.div
            key="intro-screen"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0, 
              y: "-100%",
              transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
            }}
            className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-6 text-white overflow-hidden select-none"
          >
            {/* Soft Ambient Radial Background Lights */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
            
            <div className="max-w-md w-full space-y-6 text-center z-10">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="space-y-2.5"
              >
                <h1 className="text-3xl font-extrabold tracking-[0.25em] text-white uppercase font-sans">
                  ETHAN SALTOS
                </h1>
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-indigo-400">
                  {lang === "es" 
                    ? "Marketing • Comunicación • Desarrollo" 
                    : lang === "en" 
                    ? "Marketing • Communication • Development"
                    : "マーケティング • コミュニケーション • 開発"}
                </p>
              </motion.div>

              <div className="space-y-2">
                {/* Minimal line progress indicator */}
                <div className="h-[2px] w-full bg-slate-900 rounded-full overflow-hidden relative">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500"
                    style={{ width: `${introPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-slate-500 tracking-wider">
                  <span>{lang === "es" ? "CARGANDO EXPEDIENTE" : lang === "en" ? "LOADING ARCHIVE" : "アーカイブの読み込み中"}</span>
                  <span>{introPercent}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic PDF generation overlays */}
      <AnimatePresence>
        {pdfGenerating && (
          <motion.div
            key="pdf-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 print:hidden"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border border-emerald-500/30 p-6 rounded-2xl max-w-sm w-full text-center space-y-4 shadow-2xl shadow-emerald-500/10"
            >
              <div className="relative w-16 h-16 mx-auto">
                <div className="absolute inset-0 border-4 border-emerald-500/10 rounded-full" />
                <div className="absolute inset-0 border-4 border-emerald-400 border-t-transparent rounded-full animate-spin" />
              </div>
              <div className="space-y-1.5 text-center">
                <h3 className="text-sm font-bold text-white tracking-tight">
                  {lang === "es" ? "Estructurando Formato PDF" : lang === "en" ? "Generating Print Layout" : "印刷レイアウト自動生成中"}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {lang === "es"
                    ? "Inyectando reglas de paginación ultra-nítidas y ocultando elementos Web para un CV de alta legibilidad física."
                    : lang === "en"
                    ? "Compiling high-contrast layout configurations. Your printer layout will launch momentarily."
                    : "印刷用高コントラスト・ベクターデータのコンパイル。まもなく印刷メニューが開きます。"}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Canvas Elastic Particles Background */}
      <div className="print:hidden">
        <ParticleBackground isDark={isDark} />
      </div>

      {/* Floating Header */}
      <header
        id="navbar-header"
        className={`sticky top-0 z-50 transition-all duration-300 backdrop-blur-md border-b print:hidden ${
          isDark
            ? "bg-slate-950/70 border-purple-950/30"
            : "bg-white/70 border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between">
          {/* Logo */}
          <button
            id="nav-logo"
            onClick={() => setActiveTab("home")}
            className="flex items-center space-x-2 text-left focus:outline-none"
          >
            <span
              className={`text-xl font-bold tracking-tight bg-gradient-to-r bg-clip-text text-transparent ${
                isDark
                  ? "from-indigo-400 via-purple-400 to-rose-400"
                  : "from-indigo-600 via-purple-600 to-rose-500"
              }`}
            >
              ES
            </span>
            <div className="hidden sm:block">
              <span className={`text-xs font-semibold uppercase tracking-widest block leading-none ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                Ethan Saltos
              </span>
              <span className="text-[10px] text-indigo-400 block tracking-tight">
                {lang === "es"
                  ? "Comunicador & Desarrollador Web"
                  : lang === "en"
                  ? "Communicator & Web Dev"
                  : "コミュニケーション & Web開発"}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {Object.entries(current.nav.tabs).map(([key, label]) => {
              const active = key === "aichat" ? isFloatingChatOpen : activeTab === key;
              return (
                <button
                  key={key}
                  id={`tab-btn-${key}`}
                  onClick={() => {
                    if (key === "aichat") {
                      setIsFloatingChatOpen(true);
                    } else {
                      setActiveTab(key);
                    }
                  }}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-300 relative focus:outline-none ${
                    active
                      ? isDark
                        ? "text-white"
                        : "text-slate-950"
                      : isDark
                      ? "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                      : "text-slate-600 hover:text-slate-950 hover:bg-slate-100"
                  }`}
                >
                  {label}
                  {active && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      id="active-tab-ind"
                      className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 rounded-full -z-10"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Settings & Controls */}
          <div className="flex items-center space-x-2">
            {/* Multi-language Selector Dropdown */}
            <div className="relative inline-block text-left" id="lang-selector-group">
              <button
                id="language-select-btn"
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase transition-all duration-350 focus:outline-none cursor-pointer ${
                  isDark
                    ? "bg-slate-900 border border-slate-800 hover:bg-slate-850 text-indigo-400"
                    : "bg-slate-100 border border-slate-200 hover:bg-slate-200 text-indigo-600"
                }`}
                title={lang === "es" ? "Cambiar idioma" : lang === "en" ? "Change language" : "言語を変更"}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === "es" ? "ES" : lang === "en" ? "EN" : "JP"}</span>
                <ChevronDown className={`w-3 h-3 text-slate-500 transition-transform duration-300 ${isLangMenuOpen ? "rotate-180" : ""}`} />
              </button>

              {isLangMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsLangMenuOpen(false)} />
                  <div
                    id="lang-dropdown-menu"
                    className={`absolute right-0 mt-2 w-32 rounded-xl shadow-xl border backdrop-blur-md transition-all duration-200 origin-top-right z-50 p-1 space-y-0.5 ${
                      isDark
                        ? "bg-slate-950/95 border-slate-850 text-slate-200"
                        : "bg-white/95 border-slate-200 text-slate-800"
                    }`}
                  >
                    <button
                      onClick={() => {
                        selectLanguage("es");
                        setIsLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                        lang === "es"
                          ? "bg-indigo-600/15 text-indigo-400 font-semibold"
                          : isDark ? "hover:bg-slate-900" : "hover:bg-slate-100"
                      }`}
                    >
                      <span>Español</span>
                      {lang === "es" && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                    </button>
                    <button
                      onClick={() => {
                        selectLanguage("en");
                        setIsLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                        lang === "en"
                          ? "bg-indigo-600/15 text-indigo-400"
                          : isDark ? "hover:bg-slate-900" : "hover:bg-slate-100"
                      }`}
                    >
                      <span>English</span>
                      {lang === "en" && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                    </button>
                    <button
                      onClick={() => {
                        selectLanguage("jp");
                        setIsLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                        lang === "jp"
                          ? "bg-indigo-600/15 text-indigo-400"
                          : isDark ? "hover:bg-slate-900" : "hover:bg-slate-100"
                      }`}
                    >
                      <span>日本語</span>
                      {lang === "jp" && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Strategic Persistent CV PDF Downloader in Header */}
            <button
              id="header-cv-download-btn"
              onClick={handleDownloadPDF}
              disabled={pdfGenerating}
              className={`hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 focus:outline-none cursor-pointer disabled:opacity-50 border ${
                isDark
                  ? "bg-slate-900 border-slate-800 text-indigo-300 hover:text-white hover:bg-slate-850 hover:border-indigo-500/50"
                  : "bg-slate-50 border-slate-200 text-indigo-705 hover:text-indigo-900 hover:bg-slate-100 hover:border-indigo-400"
              }`}
              title={lang === "es" ? "Descargar CV (PDF)" : "Download CV (PDF)"}
            >
              {pdfGenerating ? (
                <span className="w-3.5 h-3.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin shrink-0" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{lang === "es" ? "Descargar CV" : "Download CV"}</span>
            </button>

            {/* Dark/Light mode toggle */}
            <button
              id="theme-toggle"
              onClick={toggleTheme}
              className={`p-1.5 rounded-full border transition-all duration-300 focus:outline-none ${
                isDark
                  ? "bg-slate-900 border-slate-800 text-amber-400 hover:text-amber-300 hover:bg-slate-850"
                  : "bg-slate-100 border-slate-200 text-indigo-700 hover:text-indigo-800 hover:bg-slate-200"
              }`}
              title={lang === "es" ? "Cambiar apariencia" : "Change appearance"}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile menu trigger */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setActiveTab(activeTab === "menu" ? "home" : "menu")}
              className={`p-1.5 rounded-md md:hidden focus:outline-none ${
                isDark
                  ? "text-slate-200 hover:bg-slate-900"
                  : "text-slate-800 hover:bg-slate-100"
              }`}
            >
              {activeTab === "menu" ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main layout frame */}
      <main id="content-container" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {activeTab === "menu" && (
            <motion.div
              key="mobile-nav-menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`md:hidden rounded-2xl p-4 border mb-6 ${
                isDark
                  ? "bg-slate-950/90 border-slate-800"
                  : "bg-white/90 border-slate-200"
              }`}
            >
              <div className="flex flex-col space-y-2">
                {Object.entries(current.nav.tabs).map(([key, label]) => {
                  const active = key === "aichat" ? isFloatingChatOpen : activeTab === key;
                  return (
                    <button
                      key={key}
                      id={`mobile-tab-btn-${key}`}
                      onClick={() => {
                        if (key === "aichat") {
                          setIsFloatingChatOpen(true);
                          setActiveTab("home");
                        } else {
                          setActiveTab(key);
                        }
                      }}
                      className={`w-full text-left py-2 px-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                        active
                          ? "bg-indigo-500 text-white"
                          : isDark
                          ? "text-slate-300 hover:bg-slate-900"
                          : "text-slate-700 hover:bg-slate-105"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* HOME VIEW */}
          {activeTab === "home" && (
            <motion.div
              key="view-home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="space-y-12"
            >
              {/* HERO SECTION */}
              <section id="hero-sec" className="max-w-4xl mr-auto flex flex-col justify-center space-y-6 pt-4 md:pt-10 text-left">
                {/* Rotating Special Badge */}
                <div className="flex items-center space-x-2">
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
                  </span>
                  <span className="text-xs font-bold font-mono tracking-widest text-indigo-400 uppercase">
                    {current.hero.tag}
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none">
                  <span
                    className={`block mt-2 bg-gradient-to-r bg-clip-text text-transparent ${
                      isDark
                        ? "from-white via-indigo-200 to-rose-200"
                        : "from-slate-900 via-indigo-600 to-rose-600"
                    }`}
                  >
                    {current.hero.title1} {current.hero.title2}
                  </span>
                </h1>

                <p className={`text-base sm:text-lg leading-relaxed max-w-3xl ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  {current.hero.sub}
                </p>

                {/* Interactive Button Grid - Polished and Cleaned up to avoid clutter */}
                <div className="flex flex-wrap gap-4 pt-3.5 print:hidden">
                  <button
                    id="hero-cta-portfolio"
                    onClick={() => setActiveTab("portfolio")}
                    className="px-7 py-3 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-all duration-300 shadow-xl shadow-indigo-500/10 hover:shadow-indigo-500/25 hover:-translate-y-0.5 active:translate-y-0 flex items-center space-x-2 group focus:outline-none cursor-pointer"
                  >
                    <span>{current.hero.ctaPortfolio}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </button>

                  <button
                    id="hero-cta-ai"
                    onClick={() => setIsFloatingChatOpen(true)}
                    className={`px-7 py-3 text-xs font-bold rounded-xl transition-all duration-300 flex items-center space-x-2 group focus:outline-none cursor-pointer hover:-translate-y-0.5 border ${
                      isDark 
                        ? "bg-slate-900 border-indigo-950/80 hover:bg-slate-850 hover:border-indigo-400/50 text-indigo-200 shadow-lg shadow-indigo-500/5" 
                        : "bg-white border-slate-205 text-indigo-700 hover:bg-slate-50 hover:border-indigo-505 hover:shadow-lg hover:shadow-indigo-500/10"
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-purple-400 animate-pulse group-hover:rotate-12 transition-transform duration-300" />
                    <span>{current.hero.ctaAI}</span>
                  </button>
                </div>
              </section>

              {/* STATS COUNT */}
              <section id="stats-sec" className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                <div className={`p-4 rounded-xl border text-center relative overflow-hidden backdrop-blur-sm shadow-sm transition-all duration-300 ${isDark ? "bg-slate-950/40 border-slate-850" : "bg-white/40 border-slate-200"}`}>
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-500" />
                  <span className="block text-3xl font-mono font-extrabold text-transparent bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text">
                    <CountUpValue value={33} />
                  </span>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-2">{current.stats.snap}</p>
                </div>

                <div className={`p-4 rounded-xl border text-center relative overflow-hidden backdrop-blur-sm shadow-sm transition-all duration-300 ${isDark ? "bg-slate-950/40 border-slate-850" : "bg-white/40 border-slate-200"}`}>
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-indigo-500 to-rose-500" />
                  <span className="block text-3xl font-mono font-extrabold text-transparent bg-gradient-to-r from-indigo-400 to-rose-400 bg-clip-text">
                    <CountUpValue value={75} suffix="+" />
                  </span>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-2">{current.stats.webCount}</p>
                </div>

                <div className={`p-4 rounded-xl border text-center relative overflow-hidden backdrop-blur-sm shadow-sm transition-all duration-300 ${isDark ? "bg-slate-950/40 border-slate-850" : "bg-white/40 border-slate-200"}`}>
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-yellow-500 to-rose-500" />
                  <span className="block text-3xl font-mono font-extrabold text-transparent bg-gradient-to-r from-yellow-400 to-rose-400 bg-clip-text">
                    <CountUpValue value={4} />
                  </span>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-2">{current.stats.langs}</p>
                </div>

                <div className={`p-4 rounded-xl border text-center relative overflow-hidden backdrop-blur-sm shadow-sm transition-all duration-300 ${isDark ? "bg-slate-950/40 border-slate-850" : "bg-white/40 border-slate-200"}`}>
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-rose-500 to-purple-500" />
                  <span className="block text-3xl font-mono font-extrabold text-transparent bg-gradient-to-r from-rose-400 to-purple-400 bg-clip-text">
                    <CountUpValue value={10} suffix="+" />
                  </span>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-2">
                    {lang === "es" ? "Campañas UNICEF" : lang === "en" ? "UNICEF Campaigns" : "UNICEF キャンペーン"}
                  </p>
                </div>
              </section>

              {/* INTERACTIVE AI ACCELERATOR FOR RECRUITERS */}
              <section id="ai-shortcuts-panel" className={`p-5 rounded-2xl border backdrop-blur-sm relative overflow-hidden ${
                isDark ? "bg-slate-950/30 border-purple-950/20" : "bg-white border-slate-200"
              }`}>
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1 text-left">
                    <div className="flex items-center space-x-1.5 text-indigo-400">
                      <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                        {lang === "es" ? "Atajos de Entrevista Directa (Asistente IA)" : "AI Instant Direct Recruiter Shortcuts"}
                      </span>
                    </div>
                    <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      {lang === "es"
                        ? "Presiona cualquier atajo para consultar a mi doble digital entrenado con Gemini Flash."
                        : lang === "en"
                        ? "Select any query shortcut to instantly interview my Gemini-powered digital AI twin."
                        : "いずれかを選択すると、Gemini搭載のデジタルAIツインへ直接インタビューを開始します。"}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {[
                      {
                        label: lang === "es" ? "💼 Ver habilidades" : lang === "en" ? "💼 Tech Skills" : "💼 専門スキル一覧",
                        prompt: current.chatbot.prompt1
                      },
                      {
                        label: lang === "es" ? "🚀 ¿Por qué Ethan?" : lang === "en" ? "🚀 Why Ethan?" : "🚀 採用のメリット",
                        prompt: current.chatbot.prompt2
                      },
                      {
                        label: lang === "es" ? "🌎 Disponibilidad" : lang === "en" ? "🌎 Relocation" : "🌎 勤務地・対応力",
                        prompt: current.chatbot.prompt3
                      }
                    ].map((shortcut, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveTab("aichat");
                          // Execute chat transmission with short delay so UI resolves
                          setTimeout(() => {
                            sendChatMessage(shortcut.prompt);
                          }, 100);
                        }}
                        className="px-3 py-2 text-xs font-mono font-bold bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-600 hover:text-white rounded-lg transition-all duration-300 focus:outline-none cursor-pointer flex items-center space-x-1"
                      >
                        <span>{shortcut.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* CASOS DE ÉXITO (Success Stories) */}
              <section id="success-stories" className="space-y-6 pt-4">
                <div className="text-left space-y-1">
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                    {lang === "es" ? "Métricas & Rendimiento" : lang === "en" ? "Metrics & Pure Impact" : "実績 ＆ 数値評価"}
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h2 className="text-2xl font-bold tracking-tight">
                      {lang === "es" ? "📈 Casos de Éxito Corporativos" : lang === "en" ? "📈 High-Impact Success Cases" : "📈 代表事例としてのケーススタディ"}
                    </h2>
                    <p className="text-xs font-mono text-slate-400">
                      {lang === "es" ? "Problema → Solución → Resultado" : "Problem → Solution → Solid Results"}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Case 1: SEO & Web Optimization */}
                  <div className={`p-6 rounded-2xl border relative overflow-hidden backdrop-blur-sm transition-all duration-300 hover:scale-[1.01] hover:shadow-lg ${
                    isDark ? "bg-slate-950/40 border-slate-850 hover:border-indigo-500/30" : "bg-white border-slate-200 hover:border-indigo-400"
                  }`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/20">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
                          {lang === "es" ? "SEO & Core Web Vitals" : "Web Engine Performance"}
                        </span>
                        <h3 className={`text-base font-bold text-left ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {lang === "es" ? "Optimización de Tráfico — Mercari Japan" : lang === "en" ? "Traffic Hyper-growth — Mercari Japan" : "メルカリ日本 — SEOとスピード"}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-4 text-left text-xs">
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] font-bold text-red-500 uppercase tracking-wider block">
                          🔴 {lang === "es" ? "PROBLEMA:" : "THE PROBLEM:"}
                        </span>
                        <p className={isDark ? "text-slate-300" : "text-slate-600"}>
                          {lang === "es" 
                            ? "Descenso recurrente en el tráfico de visitantes móviles internacionales y una pérdida acumulada del 45% de conversiones debido a páginas lentas y falta de enrutamiento semántico en buscadores."
                            : lang === "en"
                            ? "A structural drop in international mobile user traffic and a measured 45% loss in conversion pipelines caused by heavy render weights and a lack of local semantic SEO structures."
                            : "サーバー表示速度の低下と最適化されていないSEO設計により、モバイル経由の新規CV率が45%停滞。"}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-mono text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                          🔵 {lang === "es" ? "SOLUCIÓN:" : "THE SOLUTION:"}
                        </span>
                        <p className={isDark ? "text-slate-400" : "text-slate-600"}>
                          {lang === "es"
                            ? "Rediseño estratégico migrando las landings críticas a Next.js (Server-Side Rendering), compresión inteligente de assets pesados y la implementación de un mapa de palabras clave en el hub comercial de Tokio."
                            : lang === "en"
                            ? "Architected and migrated critical marketing corridors to Next.js (SSR), established progressive asset compression, and drafted an aggressive bilingual localized keyword map for the Tokyo hub."
                            : "表示をNext.jsのサーバー・サイド・レンダリング（SSR）形式へ移行。大容量要素をプログレッシブに圧縮し、地域ワードマップを組み込んだ設計を開発。"}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-800/10 space-y-1">
                        <span className="font-mono text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                          🟢 {lang === "es" ? "RESULTADOS MEDICIONES:" : "THE IMPACT RESULTS:"}
                        </span>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300 font-medium">
                          <li>
                            <strong>+140%</strong> {lang === "es" ? "en tráfico orgánico en solo 6 meses." : lang === "en" ? "growth in organic search traffic within 6 months." : "半期でオーガニック検索トラフィックが140%増加。"}
                          </li>
                          <li>
                            <strong>99 / 100</strong> {lang === "es" ? "en velocidad Core Web Vitals móviles en Lighthouse." : lang === "en" ? "mobile speed scoring reached on PageSpeed metrics." : "Lighthouse表示評価において、モバイル驚異 of 99点を記録。"}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Case 2: Snapchat Lenses & Campaign Management */}
                  <div className={`p-6 rounded-2xl border relative overflow-hidden backdrop-blur-sm transition-all duration-300 hover:scale-[1.01] hover:shadow-lg ${
                    isDark ? "bg-slate-950/40 border-slate-850 hover:border-purple-500/30" : "bg-white border-slate-200 hover:border-purple-400"
                  }`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400 border border-purple-500/20">
                        <Target className="w-5 h-5 animate-pulse" />
                      </div>
                      <div className="text-left">
                        <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-purple-400 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-800/40">
                          {lang === "es" ? "AR Campaign & Virality" : "AR Engagement Engineering"}
                        </span>
                        <h3 className={`text-base font-bold text-left ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {lang === "es" ? "Filtros de Engagement — Snapchat" : lang === "en" ? "Interactive Virality Engine — Snapchat" : "Snapchat — インタラクティブAR"}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-4 text-left text-xs">
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] font-bold text-red-500 uppercase tracking-wider block">
                          🔴 {lang === "es" ? "PROBLEMA:" : "THE PROBLEM:"}
                        </span>
                        <p className={isDark ? "text-slate-350" : "text-slate-600"}>
                          {lang === "es"
                            ? "Muy baja efectividad y estancamiento de interacción en pautas publicitarias planas convencionales al tratar de captar nuevas audiencias jóvenes de la 'Generación Z' en Sudamérica."
                            : lang === "en"
                            ? "Diminishing returns and flat interest rates using traditional static ad placements for reaching hyper-active 'Gen Z' cohorts inside localized South American markets."
                            : "従来の静的バナー広告において、南米のZ世代（若年層）へのエンゲージメント率やコンバージョン率が著しく低迷。"}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-mono text-[10px] font-bold text-purple-400 uppercase tracking-wider block">
                          🔵 {lang === "es" ? "SOLUCIÓN:" : "THE SOLUTION:"}
                        </span>
                        <p className={isDark ? "text-slate-400" : "text-slate-600"}>
                          {lang === "es"
                            ? "Dirigí el desarrollo e integración de filtros interactivos AR (Lenses) 3D optimizados en Blender y Lens Studio, impulsados por dinámicas competitivas de gamificación y micro-sorteos de creador."
                            : lang === "en"
                            ? "Lobbied and built immersive augmented-reality filters and 3D assets in Blender and Lens Studio. Deployed with community creator viral loop mechanics."
                            : "BlenderならびにLens Studioを駆使し、没入型のモバイル3D AR（拡張現実）フィルターを独自製作。クリエイター提携型のバイラルキャンペーンを展開。"}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-800/10 space-y-1">
                        <span className="font-mono text-[10px] font-bold text-purple-400 uppercase tracking-wider block">
                          🟢 {lang === "es" ? "RESULTADOS MEDICIONES:" : "THE IMPACT RESULTS:"}
                        </span>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300 font-medium">
                          <li>
                            <strong>+12,000,000</strong> {lang === "es" ? "de interacciones orgánicas totales sin inversión publicitaria." : lang === "en" ? "total organic, non-paid impressions and camera-shares recorded." : "広告費ゼロで、計1200万回以上のオーガニックなカメラ共有・使用数を獲得。"}
                          </li>
                          <li>
                            <strong>+320% ROI</strong> {lang === "es" ? "en volumen de interacción activa frente a campañas tradicionales." : lang === "en" ? "improvement on customer interaction rates vs static campaigns." : "静的なマーケティングキャンペーンと比較し、費用対効果（ROI）は320%増大。"}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* FEATURED PROJECTS SUMMARY */}
              <section id="home-projects-summary" className="space-y-6 pt-4">
                <div className="text-left space-y-1">
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                    {lang === "es" ? "Métricas & Rendimiento" : lang === "en" ? "Metrics & Pure Impact" : "実績 ＆ 数値評価"}
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h2 className="text-2xl font-bold tracking-tight">
                      {lang === "es" ? "📈 Casos de Éxito Corporativos" : lang === "en" ? "📈 High-Impact Success Cases" : "📈 代表事例としてのケーススタディ"}
                    </h2>
                    <p className="text-xs font-mono text-slate-400">
                      {lang === "es" ? "Problema → Solución → Resultado" : "Problem → Solution → Solid Results"}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Case 1: SEO & Web Optimization */}
                  <div className={`p-6 rounded-2xl border relative overflow-hidden backdrop-blur-sm transition-all duration-300 hover:scale-[1.01] hover:shadow-lg ${
                    isDark ? "bg-slate-950/40 border-slate-850 hover:border-indigo-500/30" : "bg-white border-slate-200 hover:border-indigo-400"
                  }`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/20">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
                          {lang === "es" ? "SEO & Core Web Vitals" : "Web Engine Performance"}
                        </span>
                        <h3 className={`text-base font-bold text-left ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {lang === "es" ? "Optimización de Tráfico — Mercari Japan" : lang === "en" ? "Traffic Hyper-growth — Mercari Japan" : "メルカリ日本 — SEOとスピード"}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-4 text-left text-xs">
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] font-bold text-red-500 uppercase tracking-wider block">
                          🔴 {lang === "es" ? "PROBLEMA:" : "THE PROBLEM:"}
                        </span>
                        <p className={isDark ? "text-slate-300" : "text-slate-600"}>
                          {lang === "es" 
                            ? "Descenso recurrente en el tráfico de visitantes móviles internacionales y una pérdida acumulada del 45% de conversiones debido a páginas lentas y falta de enrutamiento semántico en buscadores."
                            : lang === "en"
                            ? "A structural drop in international mobile user traffic and a measured 45% loss in conversion pipelines caused by heavy render weights and a lack of local semantic SEO structures."
                            : "サーバー表示速度の低下と最適化されていないSEO設計により、モバイル経由の新規CV率が45%停滞。"}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-mono text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                          🔵 {lang === "es" ? "SOLUCIÓN:" : "THE SOLUTION:"}
                        </span>
                        <p className={isDark ? "text-slate-400" : "text-slate-600"}>
                          {lang === "es"
                            ? "Rediseño estratégico migrando las landings críticas a Next.js (Server-Side Rendering), compresión inteligente de assets pesados y la implementación de un mapa de palabras clave en el hub comercial de Tokio."
                            : lang === "en"
                            ? "Architected and migrated critical marketing corridors to Next.js (SSR), established progressive asset compression, and drafted an aggressive bilingual localized keyword map for the Tokyo hub."
                            : "表示をNext.jsのサーバー・サイド・レンダリング（SSR）形式へ移行。大容量要素をプログレッシブに圧縮し、地域ワードマップを組み込んだ設計を開発。"}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-800/10 space-y-1">
                        <span className="font-mono text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                          🟢 {lang === "es" ? "RESULTADOS MEDICIONES:" : "THE IMPACT RESULTS:"}
                        </span>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300 font-medium">
                          <li>
                            <strong>+140%</strong> {lang === "es" ? "en tráfico orgánico en solo 6 meses." : lang === "en" ? "growth in organic search traffic within 6 months." : "半期でオーガニック検索トラフィックが140%増加。"}
                          </li>
                          <li>
                            <strong>99 / 100</strong> {lang === "es" ? "en velocidad Core Web Vitals móviles en Lighthouse." : lang === "en" ? "mobile speed scoring reached on PageSpeed metrics." : "Lighthouse表示評価において、モバイル驚異 of 99点を記録。"}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Case 2: Snapchat Lenses & Campaign Management */}
                  <div className={`p-6 rounded-2xl border relative overflow-hidden backdrop-blur-sm transition-all duration-300 hover:scale-[1.01] hover:shadow-lg ${
                    isDark ? "bg-slate-950/40 border-slate-850 hover:border-purple-500/30" : "bg-white border-slate-200 hover:border-purple-400"
                  }`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400 border border-purple-500/20">
                        <Target className="w-5 h-5 animate-pulse" />
                      </div>
                      <div className="text-left">
                        <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-purple-400 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-800/40">
                          {lang === "es" ? "AR Campaign & Virality" : "AR Engagement Engineering"}
                        </span>
                        <h3 className={`text-base font-bold text-left ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {lang === "es" ? "Filtros de Engagement — Snapchat" : lang === "en" ? "Interactive Virality Engine — Snapchat" : "Snapchat — インタラクティブAR"}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-4 text-left text-xs">
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] font-bold text-red-500 uppercase tracking-wider block">
                          🔴 {lang === "es" ? "PROBLEMA:" : "THE PROBLEM:"}
                        </span>
                        <p className={isDark ? "text-slate-350" : "text-slate-600"}>
                          {lang === "es"
                            ? "Muy baja efectividad y estancamiento de interacción en pautas publicitarias planas convencionales al tratar de captar nuevas audiencias jóvenes de la 'Generación Z' en Sudamérica."
                            : lang === "en"
                            ? "Diminishing returns and flat interest rates using traditional static ad placements for reaching hyper-active 'Gen Z' cohorts inside localized South American markets."
                            : "従来の静的バナー広告において、南米のZ世代（若年層）へのエンゲージメント率やコンバージョン率が著しく低迷。"}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-mono text-[10px] font-bold text-purple-400 uppercase tracking-wider block">
                          🔵 {lang === "es" ? "SOLUCIÓN:" : "THE SOLUTION:"}
                        </span>
                        <p className={isDark ? "text-slate-400" : "text-slate-600"}>
                          {lang === "es"
                            ? "Dirigí el desarrollo e integración de filtros interactivos AR (Lenses) 3D optimizados en Blender y Lens Studio, impulsados por dinámicas competitivas de gamificación y micro-sorteos de creador."
                            : lang === "en"
                            ? "Lobbied and built immersive augmented-reality filters and 3D assets in Blender and Lens Studio. Deployed with community creator viral loop mechanics."
                            : "BlenderならびにLens Studioを駆使し、没入型のモバイル3D AR（拡張現実）フィルターを独自製作。クリエイター提携型のバイラルキャンペーンを展開。"}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-800/10 space-y-1">
                        <span className="font-mono text-[10px] font-bold text-purple-400 uppercase tracking-wider block">
                          🟢 {lang === "es" ? "RESULTADOS MEDICIONES:" : "THE IMPACT RESULTS:"}
                        </span>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300 font-medium">
                          <li>
                            <strong>+12,000,000</strong> {lang === "es" ? "de interacciones orgánicas totales sin inversión publicitaria." : lang === "en" ? "total organic, non-paid impressions and camera-shares recorded." : "広告費ゼロで、計1200万回以上のオーガニックなカメラ共有・使用数を獲得。"}
                          </li>
                          <li>
                            <strong>+320% ROI</strong> {lang === "es" ? "en volumen de interacción activa frente a campañas tradicionales." : lang === "en" ? "improvement on customer interaction rates vs static campaigns." : "静的なマーケティングキャンペーンと比較し、費用対効果（ROI）は320%増大。"}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* FEATURED PROJECTS SUMMARY */}
              <section id="home-projects-summary" className="space-y-6 pt-4">
                <div className="flex items-center justify-between">
                  <div className="text-left space-y-1">
                    <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                      {lang === "es" ? "Resumen de Proyectos" : "Projects Showcase"}
                    </span>
                    <h2 className="text-2xl font-bold tracking-tight">
                      {lang === "es" ? "Creaciones Destacadas" : "Featured Creations"}
                    </h2>
                  </div>
                  <button
                    onClick={() => setActiveTab("portfolio")}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-slate-800 text-xs text-indigo-400 font-bold hover:bg-slate-900 hover:text-indigo-300 transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>{lang === "es" ? "Ver portafolio de proyectos" : "View portfolio"}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {portfolioItems.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className={`p-5 rounded-2xl border flex flex-col justify-between h-72 backdrop-blur-sm relative overflow-hidden group shadow-sm transition-all duration-300 ${
                        isDark
                          ? "bg-slate-950/60 border-slate-850 hover:border-indigo-400/30"
                          : "bg-white/75 border-slate-200 hover:border-indigo-500/30"
                      }`}
                    >
                      {/* Iframe live preview */}
                      <div className="absolute inset-0 z-0 rounded-2xl overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <iframe
                          src={item.url}
                          title={item.title}
                          className="w-full h-full border-0 scale-[0.6] origin-top-left"
                          style={{ width: "167%", height: "167%" }}
                          loading="lazy"
                          sandbox="allow-scripts allow-same-origin"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? "from-slate-950 via-slate-950/60 to-slate-950/10" : "from-white via-white/60 to-white/10"}`} />
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/30 border border-indigo-950/20 px-2 py-0.5 rounded">
                            {item.tags[0]}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500">{item.tags[3]}</span>
                        </div>
                        <h3 className={`text-base font-bold group-hover:text-indigo-400 transition-colors uppercase font-mono ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {item.title}
                        </h3>
                        <p className={`text-xs line-clamp-3 leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {lang === "es" ? item.descEs : lang === "en" ? item.descEn : item.descJp}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-900/40 flex items-center justify-between">
                        <span className="text-[9px] font-mono text-slate-500 truncate max-w-[155px]">
                          {item.url.replace("https://", "")}
                        </span>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 px-2.5 bg-slate-900 hover:bg-indigo-600 hover:text-white rounded border border-slate-800 hover:border-transparent text-[10px] font-mono font-bold text-indigo-400 transition-all flex items-center space-x-1"
                        >
                          <span>{lang === "es" ? "Visitar" : "Visit"}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {/* PORTFOLIO VIEW */}
          {activeTab === "portfolio" && (
            <motion.div
              key="view-portfolio"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              <div className="text-left space-y-2 max-w-2xl">
                <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">{current.portfolio.title}</span>
                <h2 className="text-3xl font-extrabold tracking-tight">{current.portfolio.subtitle}</h2>
                <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                  {current.portfolio.desc}
                </p>
              </div>

              {/* WEBSITES SUB-SECTION (una sola sección, no tarjetas) */}
              <div className={`rounded-3xl border p-6 sm:p-8 backdrop-blur-md transition-all duration-300 ${
                isDark ? "bg-slate-950/40 border-slate-850" : "bg-white border-slate-200"
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-dashed border-slate-800/40 gap-4">
                  <div className="flex items-center space-x-2">
                    <Code2 className="w-5 h-5 text-indigo-400" />
                    <h3 className="text-xl font-bold tracking-tight">
                      {lang === "es" ? "Páginas Web Desarrolladas" : lang === "en" ? "Websites Developed" : "開発されたウェブサイト"}
                    </h3>
                  </div>

                  {/* Sorting Buttons */}
                  <div className={`flex items-center p-1 rounded-xl border text-xs font-mono gap-1 self-start sm:self-auto ${
                    isDark ? "bg-slate-950/60 border-slate-800" : "bg-slate-100 border-slate-200"
                  }`}>
                    <button
                      onClick={() => setPortfolioSort("date")}
                      className={`px-3 py-1.5 rounded-lg transition-all font-semibold cursor-pointer ${
                        portfolioSort === "date"
                          ? (isDark ? "bg-indigo-600/90 text-white" : "bg-white text-slate-900 shadow-sm")
                          : (isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-800")
                      }`}
                    >
                      📅 {lang === "es" ? "Por Fecha" : lang === "en" ? "By Date" : "日付順"}
                    </button>
                    <button
                      onClick={() => setPortfolioSort("tech")}
                      className={`px-3 py-1.5 rounded-lg transition-all font-semibold cursor-pointer ${
                        portfolioSort === "tech"
                          ? (isDark ? "bg-indigo-600/90 text-white" : "bg-white text-slate-900 shadow-sm")
                          : (isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-800")
                      }`}
                    >
                      🚀 {lang === "es" ? "Por Categoría" : lang === "en" ? "By Tech Stack" : "カテゴリ順"}
                    </button>
                  </div>
                </div>

                <p className={`text-sm leading-relaxed mt-4 max-w-3xl ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                  {lang === "es"
                    ? "Producción e ingeniería de portales corporativos eficientes, sistemas e-commerce robustos y plataformas locales optimizadas para buscadores. Diseñados para una carga ultra-rápida, adaptabilidad en dispositivos móviles y posicionamiento orgánico óptimo."
                    : lang === "en"
                    ? "Engineering of high-performance corporate portals, robust e-commerce systems, and localized platforms fully optimized for Google search. Built for ultra-fast speeds, absolute mobile responsiveness, and SEO dominance."
                    : "高性能な企業サイト、堅牢なEコマースシステム、およびGoogle検索に最適化された地域プラットフォームの設計と構築。超高速な表示速度、完全なモバイルレスポンシブ、および卓越したSEO設計を実現。"}
                </p>

                {/* Single list feed of links */}
                <div className="mt-6 space-y-4">
                  {[...portfolioItems]
                    .sort((a, b) => {
                      if (portfolioSort === "date") {
                        return b.date.localeCompare(a.date);
                      } else {
                        return a.category.localeCompare(b.category);
                      }
                    })
                    .map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300 group hover:translate-x-1 ${
                        isDark 
                          ? "bg-slate-900/40 border-slate-850 hover:bg-slate-900/80 hover:border-indigo-500/20" 
                          : "bg-slate-50 border-slate-150 hover:bg-slate-100 hover:border-indigo-400/25"
                      }`}
                    >
                      <div className="space-y-2 max-w-2xl text-left">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className={`text-base font-bold uppercase tracking-tight ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                            {item.title}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-mono border ${
                            isDark ? "bg-slate-950 text-indigo-300 border-indigo-950" : "bg-white text-indigo-600 border-indigo-100"
                          }`}>
                            {lang === "es" ? "Optimizado para SEO" : lang === "en" ? "SEO Scaled" : "SEO最適化"}
                          </span>
                          <span className={`text-[10px] uppercase font-mono px-1.5 py-0.5 rounded border ${
                            item.category === "Development" 
                              ? (isDark ? "bg-emerald-950/40 text-emerald-300 border-emerald-950" : "bg-emerald-50 text-emerald-700 border-emerald-100")
                              : item.category === "Design"
                              ? (isDark ? "bg-purple-950/40 text-purple-300 border-purple-950" : "bg-purple-50 text-purple-700 border-purple-100")
                              : (isDark ? "bg-amber-950/40 text-amber-300 border-amber-950" : "bg-amber-50 text-amber-700 border-amber-100")
                          }`}>
                            {item.category}
                          </span>
                          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                            isDark ? "bg-slate-950 text-slate-400 border-slate-850" : "bg-white text-slate-500 border-slate-200"
                          }`}>
                            {item.date}
                          </span>
                        </div>

                        <p className={`text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {lang === "es" ? item.descEs : lang === "en" ? item.descEn : item.descJp}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.tags.map((tg) => (
                            <span
                              key={tg}
                              className={`text-[9px] px-2 py-0.5 rounded font-mono font-medium ${
                                isDark ? "bg-slate-950 text-slate-400 border border-slate-850" : "bg-white text-slate-500 border border-slate-200"
                              }`}
                            >
                              {tg}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center shrink-0 gap-3">
                        {/* Mini site live preview */}
                        <div className="hidden md:block w-32 h-20 rounded-lg overflow-hidden border border-slate-800 shrink-0 relative bg-slate-950">
                          <iframe
                            src={item.url}
                            title={item.title}
                            className="border-0 pointer-events-none"
                            style={{ width: "400%", height: "400%", transform: "scale(0.25)", transformOrigin: "top left" }}
                            loading="lazy"
                            sandbox="allow-scripts allow-same-origin"
                          />
                        </div>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all w-full md:w-auto shadow-sm ${
                            isDark
                              ? "bg-slate-950 hover:bg-indigo-600 hover:text-white text-indigo-300 border border-slate-800 hover:border-transparent"
                              : "bg-white hover:bg-indigo-600 hover:text-white text-indigo-600 border border-slate-200 hover:border-transparent"
                          }`}
                        >
                          <span className="font-mono text-[10px] truncate max-w-[140px] tracking-tight mr-1">
                            {item.url.replace("https://", "").replace("www.", "")}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* INTERACTIVE CREATIVE LAB */}
              <div className="space-y-6 pt-10">
                <div className="text-left space-y-2 max-w-2xl">
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                    {lang === "es" ? "Laboratorio Experimental de Interacción" : lang === "en" ? "Interactive Experimental Lab" : "インタラクティブ実験ラボ"}
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight">
                    {lang === "es" ? "Proyectos e Interfaces de Vanguardia" : lang === "en" ? "Cutting-edge UI & Audio Engines" : "先端インターフェース＆音声生成"}
                  </h2>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    {lang === "es"
                      ? "Explora componentes hiper-interactivos diseñados para maximizar la interactividad del usuario. Sintoniza frecuencias reales con el sintetizador de Web Audio o calibra los vectores del filtro AR deslizando."
                      : lang === "en"
                      ? "Interact with fully functional client-side widgets. Control raw image channels with the visual AR screen slider or play real-time frequency waveforms through our custom audio generator."
                      : "完全なクライアントサイド機能モジュール。ビジュアルARスクリーンのスライダーで画像のチャンネルを制御、または組み込み波形発生器からレトロ音声信号を生成できます。"}
                  </p>
                </div>
                <InteractiveCreativeLab lang={lang} isDark={isDark} />
              </div>

              {/* GRAPHIC DESIGN SUB-SECTION (Diseño Gráfico interactivo con galería bento y modal lightbox) */}
              <div className="space-y-6 pt-6">
                <div className="text-left space-y-2 max-w-2xl">
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                    {lang === "es" ? "Artes Creativas & Branded Media" : lang === "en" ? "Creative Arts & Branded Media" : "クリエイティブアート＆ブランドメディア"}
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight">
                    {lang === "es" ? "Portafolio de Diseño Gráfico" : lang === "en" ? "Graphic Design Portfolio" : "グラフィックデザイン・ポートフォリオ"}
                  </h2>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    {lang === "es"
                      ? "Una vitrina interactiva de mis producciones visuales de alta gama. Filtro adaptativo de capas, maquetación de marcas y elementos de realidad aumentada. Haz clic en cualquier diseño para explorar sus especificaciones y herramientas."
                      : lang === "en"
                      ? "An interactive gallery of premium creative layouts, brand systems, and augmented reality assets. Click on any block to expand its complete project guidelines and creative tools."
                      : "クリエイティブなレイアウト、ブランドシステム、AR(拡張現実)アセットのインタラクティブギャラリー。各ブロックをクリックすると、詳細なプロジェクトガイドラインと制作ソフトを確認できます。"}
                  </p>
                </div>

                {/* Bento Interactivo Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {graphicDesigns.map((design, idx) => (
                    <motion.div
                      key={design.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + idx * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedDesign(design.id)}
                      className={`relative rounded-2xl overflow-hidden cursor-pointer h-64 border transition-all duration-300 group ${
                        isDark ? "border-slate-850 bg-slate-900/50" : "border-slate-200 bg-white"
                      }`}
                    >
                      {/* Image placeholder with absolute overlay */}
                      <div className="absolute inset-0 z-0">
                        <img
                          src={design.image}
                          alt={lang === "es" ? design.titleEs : lang === "en" ? design.titleEn : design.titleJp}
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                        {/* Shadow Gradient mask */}
                        <div className={`absolute inset-0 bg-gradient-to-t ${
                          isDark ? "from-slate-950 via-slate-950/40 to-transparent" : "from-slate-100 via-slate-100/30 to-transparent"
                        }`} />
                      </div>

                      {/* Content Overlay */}
                      <div className="absolute inset-x-0 bottom-0 p-4 z-10 flex flex-col justify-end h-1/2 text-left">
                        <span className={`text-[9px] font-bold font-mono tracking-wider uppercase mb-1 ${
                          isDark ? "text-indigo-300" : "text-indigo-600"
                        }`}>
                          {lang === "es" ? design.categoryEs : lang === "en" ? design.categoryEn : design.categoryJp}
                        </span>
                        <h4 className={`text-sm font-bold truncate ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {lang === "es" ? design.titleEs : lang === "en" ? design.titleEn : design.titleJp}
                        </h4>
                        <p className="text-[10px] text-slate-400 font-medium font-mono mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {lang === "es" ? "👉 Ver detalles" : lang === "en" ? "👉 View details" : "👉 詳細を見る"}
                        </p>
                      </div>

                      {/* Floating Interactive Badge */}
                      <div className="absolute top-3 right-3 z-10">
                        <span className="bg-slate-950/80 backdrop-blur-md text-[8px] px-2 py-0.5 rounded font-mono border border-slate-850 text-slate-300">
                          {design.year}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* LIGHTBOX MODAL */}
              <AnimatePresence>
                {selectedDesign !== null && (() => {
                  const design = graphicDesigns.find(d => d.id === selectedDesign);
                  if (!design) return null;
                  return (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
                      onClick={() => setSelectedDesign(null)}
                    >
                      <motion.div
                        initial={{ scale: 0.95, y: 15 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.95, y: 15 }}
                        transition={{ type: "spring", damping: 25 }}
                        className={`w-full max-w-2xl rounded-3xl border overflow-hidden shadow-2xl relative flex flex-col ${
                          isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
                        }`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Close button */}
                        <button
                          onClick={() => setSelectedDesign(null)}
                          className={`absolute top-4 right-4 z-25 p-2 rounded-full transition-colors backdrop-blur-md ${
                            isDark ? "bg-slate-950/85 hover:bg-slate-900 text-slate-300" : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                          }`}
                        >
                          <X className="w-4 h-4" />
                        </button>

                        {/* Image frame */}
                        <div className="w-full h-64 sm:h-80 relative bg-slate-950">
                          <img
                            src={design.image}
                            alt={lang === "es" ? design.titleEs : lang === "en" ? design.titleEn : design.titleJp}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 to-transparent h-24 pointer-events-none" />
                          
                          {/* Meta info floating on bottom left of image */}
                          <div className="absolute bottom-4 left-4 text-left">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-400 bg-slate-950/70 backdrop-blur-md px-2.5 py-1 rounded border border-slate-800">
                              {lang === "es" ? design.categoryEs : lang === "en" ? design.categoryEn : design.categoryJp}
                            </span>
                            <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1.5 drop-shadow-md">
                              {lang === "es" ? design.titleEs : lang === "en" ? design.titleEn : design.titleJp}
                            </h3>
                          </div>
                        </div>

                        {/* Text Details & Technical specs */}
                        <div className="p-6 space-y-4 text-left">
                          <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                            {lang === "es" ? design.descEs : lang === "en" ? design.descEn : design.descJp}
                          </p>

                          <div className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono font-semibold ${
                            isDark ? "bg-slate-950/60 border-slate-850" : "bg-slate-50 border-slate-150"
                          }`}>
                            <div>
                              <span className="text-slate-400 uppercase block text-[10px] tracking-wider mb-1">
                                {lang === "es" ? "Herramientas de Softwares" : lang === "en" ? "Software Tools" : "使用ソフト"}
                              </span>
                              <span className={isDark ? "text-slate-200" : "text-indigo-700"}>
                                {design.tools}
                              </span>
                            </div>
                            <div className="shrink-0 text-left sm:text-right">
                              <span className="text-slate-400 uppercase block text-[10px] tracking-wider mb-1">
                                {lang === "es" ? "Año de Lanzamiento" : lang === "en" ? "Launch Year" : "発表年"}
                              </span>
                              <span className={isDark ? "text-slate-200" : "text-indigo-700"}>
                                {design.year}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </motion.div>
          )}

          {/* EXPERIENCE & TIMELINE VIEW */}
          {activeTab === "resume" && (
            <motion.div
              key="view-resume"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              {/* Timeline layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-6">
                  <div className="text-left space-y-2">
                    <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">{current.experience.title}</span>
                    <h2 className="text-3xl font-extrabold tracking-tight">{current.experience.subtitle}</h2>
                  </div>

                  {/* Vertically Styled Narrative Timeline */}
                  <div className="relative border-l-2 border-indigo-500/20 pl-6 ml-4 space-y-10 pt-2">
                    {/* Item 1 - MERCARI */}
                    <div className="relative">
                      {/* Bullet circle with glowing center */}
                      <span className="absolute -left-[31px] top-1.5 bg-slate-950 border-2 border-rose-500 w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-lg">
                        <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" />
                      </span>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center space-x-2 text-xs font-mono text-indigo-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>2024 - 2026</span>
                          <span className="bg-slate-900 text-[10px] px-2 py-0.5 rounded border border-slate-800 font-bold uppercase text-slate-300">
                            Tokyo, JP
                          </span>
                        </div>

                        <h3 className={`text-lg font-bold uppercase tracking-tight leading-snug ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {current.experience.roles.mercari.title}
                        </h3>

                        <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {current.experience.roles.mercari.p1}
                        </p>
                        <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {current.experience.roles.mercari.p2}
                        </p>
                      </div>
                    </div>

                    {/* Item 1.5 - UNICEF */}
                    <div className="relative">
                      {/* Bullet circle with glowing center */}
                      <span className="absolute -left-[31px] top-1.5 bg-slate-950 border-2 border-sky-400 w-4.5 h-4.5 rounded-full flex items-center justify-center">
                        <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" />
                      </span>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center space-x-2 text-xs font-mono text-indigo-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>2023 - 2024</span>
                          <span className="bg-slate-900 text-[10px] px-2 py-0.5 rounded border border-slate-800 font-bold uppercase text-slate-300">
                            International / LATAM
                          </span>
                        </div>

                        <h3 className={`text-lg font-bold uppercase tracking-tight leading-snug ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {lang === "es"
                            ? "Coordinador Creativo — UNICEF (Internacional, 2023 - 2024)"
                            : lang === "en"
                            ? "Creative Coordinator — UNICEF (International, 2023 - 2024)"
                            : "クリエイティブコーディネーター — UNICEF (国際部門, 2023 - 2024)"}
                        </h3>

                        <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {lang === "es"
                            ? "Dirigí la estrategia creativa y de contenido para campañas de concientización social y recaudación de fondos digitales a nivel de América Latina y Asia Pacífico, optimizando la narrativa visual."
                            : lang === "en"
                            ? "Directed creative strategy and visual content for international social impact campaigns and digital fundraising pipelines across Latin America and Asia Pacific."
                            : "中南米およびアジア太平洋における社会啓発・募金キャンペーンのクリエイティブ・コンテンツ戦略を指揮し、ストーリーテリングを最適化。"}
                        </p>
                        <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {lang === "es"
                            ? "Coordiné equipos creativos y agencias para refinar los activos gráficos de campañas nacionales de concientización, logrando un aumento significativo del engagement digital."
                            : lang === "en"
                            ? "Coordinated with dynamic creative streams and media networks, maximizing narrative message retention and boosting positive digital engagement benchmarks."
                            : "クリエイティブ制作グループやメディア代理店と協働し、キャンペーンアセットを洗練。デジタルエンゲージメントを大幅に向上させました。"}
                        </p>
                      </div>
                    </div>

                    {/* Item 2 - SNAPCHAT */}
                    <div className="relative">
                      {/* Bullet circle with glowing center */}
                      <span className="absolute -left-[31px] top-1.5 bg-slate-950 border-2 border-amber-500 w-4.5 h-4.5 rounded-full flex items-center justify-center">
                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                      </span>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center space-x-2 text-xs font-mono text-indigo-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>2020 - 2023</span>
                          <span className="bg-slate-900 text-[10px] px-2 py-0.5 rounded border border-slate-800 font-bold uppercase text-slate-300">
                            USA | Latam
                          </span>
                        </div>

                        <h3 className={`text-lg font-bold uppercase tracking-tight leading-snug ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {current.experience.roles.snap.title}
                        </h3>

                        <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {current.experience.roles.snap.p1}
                        </p>
                        <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {current.experience.roles.snap.p2}
                        </p>
                      </div>
                    </div>

                    {/* Item 3 - SPARK AR */}
                    <div className="relative">
                      {/* Bullet circle */}
                      <span className="absolute -left-[31px] top-1.5 bg-slate-950 border-2 border-indigo-500 w-4.5 h-4.5 rounded-full flex items-center justify-center">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                      </span>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center space-x-2 text-xs font-mono text-indigo-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>2021 - 2022</span>
                          <span className="bg-slate-900 text-[10px] px-2 py-0.5 rounded border border-slate-800 font-bold uppercase text-slate-300">
                            META — Spark AR
                          </span>
                        </div>

                        <h3 className={`text-lg font-bold uppercase tracking-tight leading-snug ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {current.experience.roles.spark.title}
                        </h3>

                        <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {current.experience.roles.spark.p1}
                        </p>
                        <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {current.experience.roles.spark.p2}
                        </p>
                      </div>
                    </div>

                    {/* Item 4 - VOGUE */}
                    <div className="relative">
                      {/* Bullet circle */}
                      <span className="absolute -left-[31px] top-1.5 bg-slate-950 border-2 border-slate-600 w-4.5 h-4.5 rounded-full flex items-center justify-center">
                        <span className="w-1.5 h-1.5 bg-slate-600 rounded-full" />
                      </span>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center space-x-2 text-xs font-mono text-indigo-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>2022 - 2023</span>
                          <span className="bg-slate-900 text-[10px] px-2 py-0.5 rounded border border-slate-800 font-bold uppercase text-slate-300">
                            Vogue USA
                          </span>
                        </div>

                        <h3 className={`text-lg font-bold uppercase tracking-tight leading-snug ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          {current.experience.roles.vogue.title}
                        </h3>

                        <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                          {current.experience.roles.vogue.p1}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right col - Skills box */}
                <div className="lg:col-span-4 space-y-6">
                  <div className={`p-5 rounded-2xl border backdrop-blur-sm shadow-sm ${isDark ? "bg-slate-950/40 border-slate-850" : "bg-white/80 border-slate-200"}`}>
                    <h3 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase border-b border-indigo-950/35 pb-2.5 mb-4">
                      {current.experience.skillsTitle}
                    </h3>
                    
                    {/* Animated Skill Gauges */}
                    <div className="space-y-4 mb-6">
                      {[
                        { name: "React / Next.js 15", level: 96, color: "from-sky-400 to-indigo-500" },
                        { name: "Growth Marketing & SEO", level: 98, color: "from-emerald-400 to-teal-500" },
                        { name: "Firebase (Firestore, Auth)", level: 92, color: "from-orange-400 to-amber-500" },
                        { name: "Flutter & Mobile Apps", level: 88, color: "from-cyan-400 to-blue-500" },
                        { name: "Snapchat AR & Blender", level: 94, color: "from-yellow-400 to-orange-500" },
                        { name: "Copywriting & Sales", level: 95, color: "from-purple-400 to-pink-500" }
                      ].map((skill, index) => (
                        <div key={index} className="space-y-1.5 text-left">
                          <div className="flex justify-between items-center text-xs">
                            <span className={`font-mono font-bold ${isDark ? "text-slate-350" : "text-slate-700"}`}>{skill.name}</span>
                            <span className="font-mono text-indigo-400 font-extrabold">{skill.level}%</span>
                          </div>
                          <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? "bg-slate-900" : "bg-slate-100"}`}>
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                              className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-slate-800/40 my-4 pt-4" />

                    <h4 className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-3 text-left">
                      {lang === "es" ? "OTRAS HERRAMIENTAS" : "ADDITIONAL TOOLSET"}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillBadges.map((badge) => (
                        <span
                          key={badge}
                          className="text-[10px] font-mono tracking-tight bg-slate-900/60 hover:bg-indigo-950/45 hover:text-indigo-200 border border-slate-800/60 px-2.5 py-1 rounded transition-colors text-slate-350 duration-300 select-none cursor-default"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights section */}
                  <div className={`p-5 rounded-2xl border backdrop-blur-sm hover:border-purple-500/20 transition-all shadow-sm ${isDark ? "bg-slate-950/40 border-slate-850" : "bg-white/80 border-slate-200"}`}>
                    <h3 className="text-xs font-mono font-bold tracking-widest text-transparent bg-gradient-to-r from-purple-400 to-rose-400 bg-clip-text uppercase border-b border-indigo-950/35 pb-2.5 mb-4">
                      {lang === "es" ? "ÁREAS DE EXCELENCIA" : "EXCELLENCE DOMAINS"}
                    </h3>
                    <div className="space-y-2.5">
                      <div className="flex items-start space-x-2 text-xs">
                        <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span className="text-slate-350">{lang === "es" ? "Optimización SEO On-Page, Off-Page y auditorías de carga Core Web Vitals" : "SEO auditing & high retention semantic keywords mapping"}</span>
                      </div>
                      <div className="flex items-start space-x-2 text-xs">
                        <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span className="text-slate-350">{lang === "es" ? "Liderazgo de personal internacional (Américas / Asia Pacífico / Europa)" : "Managing international personnel budgets and scaling creator pipelines"}</span>
                      </div>
                      <div className="flex items-start space-x-2 text-xs">
                        <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                        <span className="text-slate-350">{lang === "es" ? "Desarrollo de landing pages fluidas integradas a WhatsApp o sistemas CRM" : "Building ultra responsive landing pages mapped with CMS, and checkout portals"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* STUDIES / DIPLOMAS */}
              <section id="education-sec" className="border-t border-slate-900/60 pt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="text-left space-y-1">
                    <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">{current.education.title}</span>
                    <h2 className="text-2xl font-bold uppercase tracking-tight text-white">{lang === "es" ? "Formación Académica" : "Academic Background"}</h2>
                  </div>

                  <div className="space-y-4">
                    {/* Columbia */}
                    <div className={`p-4 rounded-xl border relative overflow-hidden backdrop-blur-sm transition-all duration-300 ${isDark ? "bg-slate-950/40 border-slate-850 hover:border-indigo-400/20" : "bg-white/80 border-slate-200"}`}>
                      <div className="flex items-center space-x-2 mb-2 text-xs font-mono text-purple-400">
                        <GraduationCap className="w-4 h-4" />
                        <span className="font-bold">{current.education.columbia}</span>
                      </div>
                      <p className="text-xs text-slate-200 font-bold leading-snug">{current.education.columbiaDegree}</p>
                    </div>

                    {/* Harvard */}
                    <div className={`p-4 rounded-xl border relative overflow-hidden backdrop-blur-sm transition-all duration-300 ${isDark ? "bg-slate-950/40 border-slate-850 hover:border-indigo-400/20" : "bg-white/80 border-slate-200"}`}>
                      <div className="flex items-center space-x-2 mb-2 text-xs font-mono text-purple-400">
                        <GraduationCap className="w-4 h-4" />
                        <span className="font-bold">{current.education.harvard}</span>
                      </div>
                      <p className="text-xs text-slate-200 font-bold leading-snug">{current.education.harvardCourses}</p>
                    </div>

                    {/* Next U */}
                    <div className={`p-4 rounded-xl border relative overflow-hidden backdrop-blur-sm transition-all duration-300 ${isDark ? "bg-slate-950/40 border-slate-850 hover:border-indigo-400/20" : "bg-white/80 border-slate-200"}`}>
                      <div className="flex items-center space-x-2 mb-2 text-xs font-mono text-purple-400">
                        <GraduationCap className="w-4 h-4" />
                        <span className="font-bold">{current.education.nextu}</span>
                      </div>
                      <p className="text-xs text-slate-200 font-bold leading-snug">{current.education.nextuCert}</p>
                    </div>

                    {/* Judicial Project */}
                    <div className={`p-4 rounded-xl border relative overflow-hidden backdrop-blur-sm transition-all duration-300 ${isDark ? "bg-slate-950/40 border-slate-850 hover:border-indigo-400/20" : "bg-white/80 border-slate-200"}`}>
                      <div className="flex items-center space-x-2 mb-2 text-xs font-mono text-purple-400">
                        <GraduationCap className="w-4 h-4" />
                        <span className="font-bold">{current.education.judicial}</span>
                      </div>
                      <p className="text-xs text-slate-200 font-bold leading-snug">{current.education.judicialCert}</p>
                    </div>
                  </div>
                </div>

                {/* Achievements List */}
                <div className="space-y-6">
                  <div className="text-left space-y-1">
                    <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">{current.education.goalsTitle}</span>
                    <h2 className="text-2xl font-bold uppercase tracking-tight text-white">{lang === "es" ? "Victorias Clave" : "Key Milestones"}</h2>
                  </div>

                  <div className="space-y-3.5">
                    {current.education.goalsList.map((goal, i) => (
                      <div
                        key={i}
                        className={`p-3.5 rounded-xl border flex items-start space-x-3 backdrop-blur-sm ${
                          isDark
                            ? "bg-indigo-950/10 border-indigo-950/30 text-slate-305"
                            : "bg-slate-100/60 border-slate-200 text-slate-700"
                        }`}
                      >
                        <Award className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                        <span className="text-xs font-bold leading-relaxed">{goal}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* CHAT AI ENCOUNTER VIEW */}
          {activeTab === "aichat" && (
            <motion.div
              key="view-aichat"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6 max-w-3xl mx-auto"
            >
              <div className="text-center space-y-1 sm:space-y-2">
                <span className="text-xs font-mono text-indigo-400 font-bold uppercase tracking-widest">{lang === "es" ? "Inteligencia Artificial" : "Artificial Intelligence"}</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{current.chatbot.title}</h2>
                <div className="flex items-center justify-center space-x-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                  <span className="text-[10px] uppercase tracking-widest font-mono text-green-400 font-bold">{lang === "es" ? "Conectado a Gemini Flash" : "Connected with Gemini Flash"}</span>
                </div>
              </div>

              {/* Chat Log Shell */}
              <div
                id="aichat-frame"
                className={`flex flex-col h-[460px] rounded-2xl border overflow-hidden backdrop-blur-md shadow-lg ${
                  isDark
                    ? "bg-slate-950/80 border-slate-850"
                    : "bg-white/90 border-slate-200"
                }`}
              >
                {/* Visual Title Header */}
                <div className={`p-3 border-b flex items-center justify-between ${isDark ? "bg-slate-950/50 border-slate-850" : "bg-slate-50 border-slate-200"}`}>
                  <div className="flex items-center space-x-2">
                    <Terminal className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-mono font-bold tracking-tight text-slate-300">
                      ismael-nlp-twin-v1.deb
                    </span>
                  </div>
                  <div className="flex space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-800" />
                    <span className="w-2 h-2 rounded-full bg-slate-800" />
                    <span className="w-2 h-2 rounded-full bg-slate-800" />
                  </div>
                </div>

                {/* Messages Loop Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-xs">
                  {chatMessages.map((msg, i) => {
                    const isUser = msg.role === "user";
                    return (
                      <div
                        key={i}
                        className={`flex ${isUser ? "justify-end" : "justify-start"} items-end space-x-2`}
                      >
                        {!isUser && (
                          <div className="w-6 h-6 rounded-full bg-indigo-900 flex items-center justify-center border border-indigo-800 text-[9px] font-mono text-indigo-200 font-bold uppercase">
                            Is
                          </div>
                        )}
                        <div
                          className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap ${
                            isUser
                              ? "bg-indigo-600 text-white rounded-br-none"
                              : isDark
                              ? "bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none"
                              : "bg-slate-100 border border-slate-200 text-slate-850 rounded-bl-none"
                          }`}
                        >
                          {msg.content}
                        </div>
                      </div>
                    );
                  })}

                  {/* Typing placeholder loader */}
                  {isChatLoading && (
                    <div className="flex justify-start items-end space-x-2">
                      <div className="w-6 h-6 rounded-full bg-indigo-950 flex items-center justify-center border border-indigo-850 text-[10px] font-mono font-bold text-indigo-200">
                        IS
                      </div>
                      <div className={`p-3 rounded-2xl rounded-bl-none border flex items-center space-x-1 font-mono text-xs ${isDark ? "bg-slate-900 border-slate-800 text-slate-350" : "bg-slate-100 border-slate-200 text-slate-600"}`}>
                        <span className="animate-bounce inline-block w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                        <span className="animate-bounce delay-100 inline-block w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                        <span className="animate-bounce delay-200 inline-block w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                        <span className="ml-1 text-[10px] text-slate-400">{current.chatbot.loading}</span>
                      </div>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                {/* Precompiled Suggested Terminals */}
                <div className={`p-3 border-t space-y-1.5 ${isDark ? "bg-slate-950/60 border-slate-850" : "bg-slate-50 border-slate-200"}`}>
                  <span className="text-[10px] font-mono text-slate-400 block tracking-tight">
                    {current.chatbot.suggested}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => sendChatMessage(current.chatbot.prompt1)}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono border text-left cursor-pointer transition-all duration-300 ${
                        isDark
                          ? "bg-slate-905 border-slate-800 hover:border-indigo-400 text-slate-300"
                          : "bg-white border-slate-200 hover:border-indigo-500 text-slate-700"
                      }`}
                    >
                      {current.chatbot.prompt1}
                    </button>
                    <button
                      onClick={() => sendChatMessage(current.chatbot.prompt2)}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono border text-left cursor-pointer transition-all duration-300 ${
                        isDark
                          ? "bg-slate-905 border-slate-800 hover:border-indigo-400 text-slate-300"
                          : "bg-white border-slate-200 hover:border-indigo-500 text-slate-700"
                      }`}
                    >
                      {current.chatbot.prompt2}
                    </button>
                    <button
                      onClick={() => sendChatMessage(current.chatbot.prompt3)}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono border text-left cursor-pointer transition-all duration-300 ${
                        isDark
                          ? "bg-slate-905 border-slate-800 hover:border-indigo-400 text-slate-300"
                          : "bg-white border-slate-200 hover:border-indigo-500 text-slate-700"
                      }`}
                    >
                      {current.chatbot.prompt3}
                    </button>
                  </div>
                </div>

                {/* Main typing bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendChatMessage(chatInput);
                  }}
                  className={`p-3 border-t flex space-x-2 ${isDark ? "bg-slate-950/80 border-slate-855" : "bg-white border-slate-205"}`}
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={current.chatbot.placeholder}
                    disabled={isChatLoading}
                    className={`flex-1 rounded-lg px-3 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none border ${
                      isDark
                        ? "bg-slate-900 border-slate-800 text-slate-100 placeholder-slate-500"
                        : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim() || isChatLoading}
                    className="p-1.5 focus:outline-none rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* CONTACT VIEW */}
          {activeTab === "contact" && (
            <motion.div
              key="view-contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Personal Information & Calling portals */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="text-left space-y-2">
                    <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">{lang === "es" ? "Contactos Directos" : "Direct Channels"}</span>
                    <h2 className="text-3xl font-extrabold tracking-tight">{current.contact.title}</h2>
                    <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      {current.contact.desc}
                    </p>
                  </div>

                  {/* Calling and WhatsApp Links Cards */}
                  <div className="space-y-3.5">
                    {/* Japan Line */}
                    <a
                      href="https://wa.me/819054741253"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-4 rounded-xl border flex items-center justify-between group transition-all duration-300 backdrop-blur-sm ${
                        isDark
                          ? "bg-slate-950/50 border-slate-850 hover:bg-slate-900 hover:border-green-500/30"
                          : "bg-white/80 border-slate-200 hover:bg-slate-50 hover:border-green-500/30"
                      }`}
                    >
                      <div className="flex items-center space-x-3.5 text-left">
                        <div className="p-2.5 rounded-lg bg-green-500/10 text-green-400 group-hover:scale-110 transition-transform">
                          <Phone className="w-5 h-5 font-bold" />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 block mb-0.5">
                            {current.contact.phoneJapan}
                          </span>
                          <span className="text-sm font-bold text-slate-300 font-mono tracking-tight uppercase">
                            +81 90-5474-1253
                          </span>
                        </div>
                      </div>
                      <span className="bg-green-500/20 text-green-300 text-[9px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                        WhatsApp
                      </span>
                    </a>

                    {/* Colombia Line */}
                    <a
                      href="https://wa.me/573001785145"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-4 rounded-xl border flex items-center justify-between group transition-all duration-300 backdrop-blur-sm ${
                        isDark
                          ? "bg-slate-950/50 border-slate-850 hover:bg-slate-900 hover:border-indigo-500/30"
                          : "bg-white/80 border-slate-200 hover:bg-slate-50 hover:border-indigo-500/30"
                      }`}
                    >
                      <div className="flex items-center space-x-3.5 text-left">
                        <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform">
                          <Phone className="w-5 h-5 font-bold" />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 block mb-0.5">
                            {current.contact.phoneColombia}
                          </span>
                          <span className="text-sm font-bold text-slate-300 font-mono tracking-tight uppercase">
                            +57 3001785145
                          </span>
                        </div>
                      </div>
                      <span className="bg-indigo-500/20 text-indigo-300 text-[9px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                        WhatsApp
                      </span>
                    </a>

                    {/* Ecuador Line */}
                    <a
                      href="tel:+593988651134"
                      className={`p-4 rounded-xl border flex items-center justify-between group transition-all duration-300 backdrop-blur-sm ${
                        isDark
                          ? "bg-slate-950/50 border-slate-850 hover:bg-slate-900 hover:border-purple-500/30"
                          : "bg-white/80 border-slate-200 hover:bg-slate-50 hover:border-purple-500/30"
                      }`}
                    >
                      <div className="flex items-center space-x-3.5 text-left">
                        <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
                          <Phone className="w-5 h-5 font-bold" />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 block mb-0.5">
                            {current.contact.phoneEcuador}
                          </span>
                          <span className="text-sm font-bold text-slate-300 font-mono tracking-tight uppercase">
                            +593 988651134
                          </span>
                        </div>
                      </div>
                      <span className="bg-purple-500/20 text-purple-300 text-[9px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                        {lang === "es" ? "Llamadas" : "Calls only"}
                      </span>
                    </a>

                    {/* Email and LinkedIn Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href="mailto:iesketiit@gmail.com"
                        className={`p-3 rounded-xl border text-center transition-all group duration-300 ${
                          isDark
                            ? "bg-slate-950/50 border-slate-850 hover:border-rose-400/30"
                            : "bg-white/80 border-slate-200 hover:border-rose-400/30"
                        }`}
                      >
                        <Mail className="w-5 h-5 text-rose-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                        <span className="text-[9px] uppercase font-mono font-bold text-slate-400 block tracking-tight">
                          {current.contact.email}
                        </span>
                        <span className="text-[11px] font-bold font-mono tracking-tight text-slate-300 mt-1 block overflow-hidden whitespace-nowrap text-ellipsis px-1">
                          iesketiit@gmail.com
                        </span>
                      </a>

                      <a
                        href="https://www.linkedin.com/in/ismael-saltos-esketiit"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 rounded-xl border text-center transition-all group duration-300 ${
                          isDark
                            ? "bg-slate-950/50 border-slate-850 hover:border-blue-400/30"
                            : "bg-white/80 border-slate-200 hover:border-blue-400/30"
                        }`}
                      >
                        <Linkedin className="w-5 h-5 text-blue-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                        <span className="text-[9px] uppercase font-mono font-bold text-slate-400 block tracking-tight">
                          LinkedIn Profile
                        </span>
                        <span className="text-[11px] font-bold text-slate-300 mt-1 block overflow-hidden whitespace-nowrap text-ellipsis px-1">
                          ismael-saltos-esketiit
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Form interactive card container */}
                <div className="lg:col-span-7">
                  <div
                    id="contact-form-container"
                    className={`p-6 sm:p-8 rounded-2xl border backdrop-blur-md relative overflow-hidden transition-all duration-300 ${
                      isDark
                        ? "bg-slate-950/60 border-slate-850"
                        : "bg-white/90 border-slate-200"
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {!sentSuccess ? (
                        <motion.form
                          key="raw-contact-form"
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          onSubmit={handleFormSubmit}
                          className="space-y-4"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5 text-left">
                              <label htmlFor="name" className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 block p-0.5">
                                {current.contact.form.name}
                              </label>
                              <input
                                required
                                type="text"
                                id="name"
                                name="name"
                                value={formState.name}
                                onChange={handleFormChange}
                                className={`w-full rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none border ${
                                  isDark
                                    ? "bg-slate-900 border-slate-800 text-slate-100 placeholder-slate-500"
                                    : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                                }`}
                                placeholder="Elon Musk"
                              />
                            </div>

                            <div className="space-y-1.5 text-left">
                              <label htmlFor="email" className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 block p-0.5">
                                {current.contact.form.email}
                              </label>
                              <input
                                required
                                type="email"
                                id="email"
                                name="email"
                                value={formState.email}
                                onChange={handleFormChange}
                                className={`w-full rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none border ${
                                  isDark
                                    ? "bg-slate-900 border-slate-800 text-slate-100 placeholder-slate-500"
                                    : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                                }`}
                                placeholder="elon@spacex.com"
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5 text-left">
                            <label htmlFor="message" className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 block p-0.5">
                              {current.contact.form.msg}
                            </label>
                            <textarea
                              required
                              rows={5}
                              id="message"
                              name="message"
                              value={formState.message}
                              onChange={handleFormChange}
                              className={`w-full rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none border ${
                                isDark
                                  ? "bg-slate-900 border-slate-800 text-slate-100 placeholder-slate-500"
                                  : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                              }`}
                              placeholder={
                                lang === "es"
                                  ? "Hola Ethan, quiero contratar tu talento para lanzar un nuevo portal web y optimizar nuestro SEO..."
                                  : "Hello Ethan, we want you to architect our upcoming interactive portal and drive user acquisition..."
                              }
                            />
                          </div>

                          <button
                            type="submit"
                            id="submit-contact"
                            disabled={isSending}
                            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all duration-300 shadow-md flex items-center justify-center space-x-2 cursor-pointer focus:outline-none"
                          >
                            <Send className="w-4 h-4" />
                            <span>
                              {isSending
                                ? current.contact.form.sending
                                : current.contact.form.send}
                            </span>
                          </button>
                        </motion.form>
                      ) : (
                        <motion.div
                          key="form-sent-success-panel"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-center py-10 space-y-4"
                        >
                          <div className="w-16 h-16 bg-green-500/15 border border-green-500/30 rounded-full flex items-center justify-center mx-auto text-green-400 animate-bounce">
                            <Check className="w-8 h-8" />
                          </div>

                          <h3 className="text-xl font-extrabold text-slate-100 tracking-tight">
                            {current.contact.sentSuccess}
                          </h3>

                          <p className={`text-xs leading-relaxed max-w-md mx-auto ${isDark ? "text-slate-405" : "text-slate-605"}`}>
                            {current.contact.sentDesc}
                          </p>

                          <div className="pt-2">
                            <button
                              id="reset-form"
                              onClick={() => setSentSuccess(false)}
                              className="px-4 py-2 border border-indigo-950 hover:border-indigo-400 rounded-lg text-[10px] font-mono tracking-widest font-bold uppercase text-indigo-400 transition-colors focus:outline-none"
                            >
                              {lang === "es" ? "Re-activar formulario" : "Send another message"}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Interactive Chat Drawer Window with AnimatePresence */}
      <AnimatePresence>
        {isFloatingChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className={`fixed bottom-20 right-4 z-50 w-[350px] sm:w-[400px] h-[520px] rounded-2xl border shadow-2xl flex flex-col overflow-hidden backdrop-blur-md print:hidden ${
              isDark
                ? "bg-slate-950/95 border-slate-800 text-slate-100 shadow-indigo-500/10"
                : "bg-white/98 border-slate-200 text-slate-900 shadow-slate-350/50"
            }`}
          >
            {/* Header */}
            <div className={`p-4 border-b flex items-center justify-between bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-transparent ${isDark ? "border-slate-850" : "border-slate-150"}`}>
              <div className="flex items-center space-x-2 text-left">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-xs font-mono">
                    SF
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-505 border-2 border-slate-950 rounded-full animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-bold leading-none">{current.chatbot.title}</h4>
                  <span className="text-[9px] font-mono text-green-400 font-bold block mt-1 uppercase tracking-wider">
                    {lang === "es" ? "● En línea (Gemini)" : lang === "en" ? "● Online (Gemini)" : "● オンライン"}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsFloatingChatOpen(false)}
                className={`p-1.5 rounded-full transition-colors ${
                  isDark ? "hover:bg-slate-850 text-slate-400" : "hover:bg-slate-100 text-slate-600"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 font-sans scrollbar-thin">
              {chatMessages.map((msg, idx) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={idx}
                    className={`flex ${isUser ? "justify-end" : "justify-start"} items-start space-x-2`}
                  >
                    {!isUser && (
                      <div className="w-6 h-6 rounded-full bg-indigo-900 flex items-center justify-center border border-indigo-805 text-[9px] font-mono text-indigo-200 font-bold uppercase shrink-0">
                        Sf
                      </div>
                    )}
                    <div
                      className={`max-w-[78%] rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap text-left ${
                        isUser
                          ? "bg-indigo-600 text-white rounded-tr-none shadow-sm shadow-indigo-600/20"
                          : isDark
                          ? "bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none"
                          : "bg-slate-50 border border-slate-200 text-slate-850 rounded-tl-none"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}
              {isChatLoading && (
                <div className="flex justify-start items-center space-x-2">
                  <div className="w-6 h-6 rounded-full bg-indigo-950 flex items-center justify-center border border-indigo-850 text-[10px] font-mono font-bold text-indigo-200 shrink-0">
                    Sf
                  </div>
                  <div className={`p-2.5 rounded-xl rounded-tl-none border flex items-center space-x-1.5 font-mono text-[10px] ${isDark ? "bg-slate-900 border-slate-800 text-slate-350" : "bg-slate-100 border-slate-200 text-slate-600"}`}>
                    <span className="inline-block w-1 h-1 bg-indigo-400 rounded-full animate-bounce" />
                    <span className="inline-block w-1 h-1 bg-indigo-400 rounded-full animate-bounce delay-100" />
                    <span className="inline-block w-1 h-1 bg-indigo-400 rounded-full animate-bounce delay-200" />
                    <span>{lang === "es" ? "Escribiendo..." : "Thinking..."}</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions Prompts pill bar */}
            <div className={`p-2.5 border-t text-left ${isDark ? "bg-slate-950/80 border-slate-850" : "bg-slate-50/50 border-slate-150"}`}>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block mb-1">
                {current.chatbot.suggested}
              </span>
              <div className="flex wrap gap-1 text-[10px]">
                <button
                  onClick={() => sendChatMessage(current.chatbot.prompt1)}
                  className={`px-2 py-1 rounded-lg border text-left cursor-pointer transition-colors ${
                    isDark
                      ? "bg-slate-900 border-slate-800 text-slate-200 hover:border-indigo-500/50 hover:bg-slate-850 hover:text-white"
                      : "bg-white border-slate-200 text-slate-700 hover:border-indigo-400 hover:bg-slate-50 hover:text-indigo-600"
                  }`}
                >
                  💡 {lang === "es" ? "Habilidades" : "Skills"}
                </button>
                <button
                  onClick={() => sendChatMessage(current.chatbot.prompt2)}
                  className={`px-2 py-1 rounded-lg border text-left cursor-pointer transition-colors ${
                    isDark
                      ? "bg-slate-900 border-slate-800 text-slate-200 hover:border-indigo-500/50 hover:bg-slate-850 hover:text-white"
                      : "bg-white border-slate-200 text-slate-700 hover:border-indigo-400 hover:bg-slate-50 hover:text-indigo-600"
                  }`}
                >
                  🌍 {lang === "es" ? "Trayectoria" : "Worldwide roles"}
                </button>
                <button
                  onClick={() => sendChatMessage(current.chatbot.prompt3)}
                  className={`px-2 py-1 rounded-lg border text-left cursor-pointer transition-colors ${
                    isDark
                      ? "bg-slate-900 border-slate-800 text-slate-200 hover:border-indigo-500/50 hover:bg-slate-850 hover:text-white"
                      : "bg-white border-slate-200 text-slate-700 hover:border-indigo-400 hover:bg-slate-50 hover:text-indigo-600"
                  }`}
                >
                  📍 {lang === "es" ? "Mudarse" : "Relocate"}
                </button>
              </div>
            </div>

            {/* Input form footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!chatInput.trim() || isChatLoading) return;
                sendChatMessage(chatInput);
              }}
              className={`p-3 border-t flex items-center space-x-2 ${isDark ? "bg-slate-900/60 border-slate-850" : "bg-slate-50 border-slate-150"}`}
            >
              <input
                required
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={isChatLoading}
                placeholder={current.chatbot.placeholder}
                className={`flex-1 text-xs rounded-xl px-3 py-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none border transition-colors ${
                  isDark
                    ? "bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-indigo-500"
                    : "bg-white border-slate-200 text-slate-950 placeholder-slate-450 focus:border-indigo-400"
                }`}
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isChatLoading}
                className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-40 transition-colors focus:outline-none cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Widget Recruiter Button Overlay with AnimatePresence - ALWAYS visible except on print */}
      <div className="fixed bottom-4 right-4 z-40 print:hidden">
        <motion.button
          initial={{ opacity: 0, scale: 0.3, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.6 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsFloatingChatOpen(!isFloatingChatOpen)}
          title={lang === "es" ? "Conversar con Sofía (AI)" : "Chat with Sofía (AI)"}
          id="recruiter-ai-btn"
          className="relative group p-3.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white rounded-full shadow-2xl flex items-center justify-center border border-indigo-400/30 focus:outline-none cursor-pointer"
        >
          {isFloatingChatOpen ? (
            <X className="w-5 h-5 text-white" />
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-slate-950 rounded-full" />
              {/* Tooltip badge that slides out to invite user */}
              <div className="absolute right-14 bg-slate-900 text-[10px] font-bold text-indigo-300 border border-indigo-500/25 px-2.5 py-1.5 rounded-xl shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase font-mono tracking-wider">
                {lang === "es" ? "Preguntar a Sofía ⚡" : lang === "en" ? "Chat with Sofía ⚡" : "ソフィアと話す ⚡"}
              </div>
            </>
          )}
        </motion.button>
      </div>

      {/* Footer Details */}
      <footer
        id="footer-sec"
        className={`mt-16 border-t pb-12 pt-14 text-xs relative z-[15] print:hidden ${
          isDark
            ? "bg-slate-950/80 border-slate-900 text-slate-400"
            : "bg-slate-100/90 border-slate-200 text-slate-600"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
          {/* Main Footer Sitemap Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
            {/* Column 1: Success cases */}
            <div className="space-y-4">
              <h4 className="font-sans font-bold uppercase tracking-wider text-indigo-400 text-xs">
                🏆 {lang === "es" ? "Casos de Éxito" : lang === "en" ? "Success Stories" : "代表事例"}
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("home");
                      setTimeout(() => {
                        document.getElementById("success-stories")?.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                    }}
                    className={`hover:text-indigo-400 transition-colors text-left focus:outline-none cursor-pointer ${isDark ? "text-slate-400" : "text-slate-650"}`}
                  >
                    • {lang === "es" ? "Optimización SEO Mercari" : "Mercari SEO Mastery"}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("home");
                      setTimeout(() => {
                        document.getElementById("success-stories")?.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                    }}
                    className={`hover:text-indigo-400 transition-colors text-left focus:outline-none cursor-pointer ${isDark ? "text-slate-400" : "text-slate-650"}`}
                  >
                    • {lang === "es" ? "Medios Gamificados Snapchat" : "Snapchat AR Campaign"}
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Timeline */}
            <div className="space-y-4">
              <h4 className="font-sans font-bold uppercase tracking-wider text-indigo-400 text-xs">
                ⏳ {lang === "es" ? "Trayectoria" : lang === "en" ? "Timeline" : "職務経歴"}
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("resume");
                    }}
                    className={`hover:text-indigo-400 transition-colors text-left focus:outline-none cursor-pointer ${isDark ? "text-slate-400" : "text-slate-650"}`}
                  >
                    • Mercari Japan (2024 - 2026)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("resume");
                    }}
                    className={`hover:text-indigo-400 transition-colors text-left focus:outline-none cursor-pointer ${isDark ? "text-slate-400" : "text-slate-650"}`}
                  >
                    • Snap Inc. USA (2020 - 2023)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("resume");
                    }}
                    className={`hover:text-indigo-400 transition-colors text-left focus:outline-none cursor-pointer ${isDark ? "text-slate-400" : "text-slate-650"}`}
                  >
                    • Meta Spark AR (2021 - 2022)
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Skills */}
            <div className="space-y-4">
              <h4 className="font-sans font-bold uppercase tracking-wider text-indigo-400 text-xs">
                ⚡ {lang === "es" ? "Habilidades" : lang === "en" ? "Core Tech" : "主要製品"}
              </h4>
              <div className="flex flex-wrap gap-1.5 justify-start">
                {["Next.js", "React", "Firebase", "Flutter", "Blender", "SEO"].map((tag) => (
                  <span
                    key={tag}
                    className={`text-[9px] font-mono px-2 py-0.5 rounded border border-slate-850 uppercase ${
                      isDark ? "bg-slate-900/45 text-slate-400" : "bg-slate-200/50 text-slate-700"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Column 4: Download CV & Contact */}
            <div className="space-y-4">
              <h4 className="font-sans font-bold uppercase tracking-wider text-indigo-400 text-xs">
                📄 {lang === "es" ? "Recursos Oficiales" : lang === "en" ? "Official Assets" : "資料の取得"}
              </h4>
              <div className="flex flex-col space-y-2.5">
                <button
                  onClick={handleDownloadPDF}
                  disabled={pdfGenerating}
                  className="flex items-center space-x-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-sans focus:outline-none cursor-pointer text-left uppercase font-bold"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>{pdfGenerating ? "..." : (current.hero.ctaResume || "Descargar CV (PDF)")}</span>
                </button>
                
                <button
                  onClick={() => setActiveTab("contact")}
                  className={`hover:text-indigo-400 transition-colors text-left focus:outline-none cursor-pointer`}
                >
                  ✉️ {lang === "es" ? "Líneas de Contratación" : "Hire Direct Lines"}
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800/30 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono">
            <p className="flex items-center space-x-1 justify-center leading-none">
              <span>&copy; {new Date().getFullYear()} Ethan Saltos.</span>
              <span>{lang === "es" ? "Desarrollado en Next.js." : "Engineered with NextJS App Router."}</span>
            </p>
            <p className="text-[10px] mt-2 sm:mt-0 text-slate-500/80">
              {lang === "es" ? "Estado actual: Viajando (Disponible de inmediato)" : "Current status: Traveling (Available immediately)"}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
