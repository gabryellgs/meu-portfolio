import { useEffect, useState } from 'react';
import { CardStack } from './ui/card-stack';
import { GlassBlogCard } from './ui/glass-blog-card-shadcnui';

function useCardConfig() {
  const calc = () => {
    if (typeof window === 'undefined') return { w: 480, h: 300, maxVisible: 7, spreadDeg: 48, overlap: 0.48, depthPx: 140, tiltXDeg: 12 };
    const vw = window.innerWidth;
    if (vw < 360) return { w: Math.max(210, vw - 44), h: 175, maxVisible: 3, spreadDeg: 14, overlap: 0.72, depthPx: 40, tiltXDeg: 4 };
    if (vw < 480) return { w: Math.min(280, vw - 56), h: 205, maxVisible: 3, spreadDeg: 18, overlap: 0.66, depthPx: 55, tiltXDeg: 6 };
    if (vw < 640) return { w: Math.min(340, vw - 64), h: 235, maxVisible: 5, spreadDeg: 26, overlap: 0.58, depthPx: 75, tiltXDeg: 8 };
    if (vw < 900) return { w: Math.min(400, vw - 120), h: 260, maxVisible: 5, spreadDeg: 34, overlap: 0.54, depthPx: 100, tiltXDeg: 10 };
    if (vw < 1200) return { w: 420, h: 275, maxVisible: 5, spreadDeg: 40, overlap: 0.5, depthPx: 120, tiltXDeg: 10 };
    return { w: 480, h: 300, maxVisible: 7, spreadDeg: 48, overlap: 0.48, depthPx: 140, tiltXDeg: 12 };
  };
  const [cfg, setCfg] = useState(calc);
  useEffect(() => {
    const onResize = () => setCfg(calc());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return cfg;
}

const softSkillsItems = [
  {
    id: 1,
    title: "Resolução de Problemas",
    description: "Análise crítica e soluções criativas para desafios técnicos complexos",
    tag: "Pensamento Analítico",
    imageSrc: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
  },
  {
    id: 2,
    title: "Trabalho em Equipe",
    description: "Colaboração eficaz em times multidisciplinares, comunicação clara e empatia",
    tag: "Colaboração",
    imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop",
  },
  {
    id: 3,
    title: "Comunicação",
    description: "Articulação clara de ideias técnicas para stakeholders técnicos e não-técnicos",
    tag: "Comunicação Efetiva",
    imageSrc: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&h=500&fit=crop",
  },
  {
    id: 4,
    title: "Proatividade",
    description: "Iniciativa para identificar problemas e propor melhorias antes que se tornem críticos",
    tag: "Autonomia",
    imageSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=500&fit=crop",
  },
  {
    id: 5,
    title: "Adaptabilidade",
    description: "Aprendizado rápido de novas tecnologias e adaptação a mudanças de escopo e requisitos",
    tag: "Aprendizado Contínuo",
    imageSrc: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop",
  },
  {
    id: 6,
    title: "Liderança",
    description: "Orientação de times técnicos, mentoria e tomada de decisão sob pressão",
    tag: "Liderança Técnica",
    imageSrc: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=500&fit=crop",
  },
  {
    id: 7,
    title: "Criatividade",
    description: "Inovação em soluções técnicas, design de APIs elegantes e experiências de usuário únicas",
    tag: "Inovação",
    imageSrc: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=500&fit=crop",
  },
  {
    id: 8,
    title: "Foco em Resultados",
    description: "Entrega consistente de valor, métricas de qualidade e cumprimento de prazos",
    tag: "Orientação a Resultados",
    imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
  },
];

function SoftSkillCard(item) {
  return (
    <GlassBlogCard
      title={item.title}
      excerpt={item.description}
      image={item.imageSrc}
      tags={[item.tag]}
    />
  );
}

export default function SoftSkillsCardStack() {
  const cfg = useCardConfig();
  return (
    <div className="softskills-cardstack-section">
      <p className="softskills-label">Soft Skills</p>
      <CardStack
        items={softSkillsItems}
        initialIndex={0}
        maxVisible={cfg.maxVisible}
        cardWidth={cfg.w}
        cardHeight={cfg.h}
        overlap={cfg.overlap}
        spreadDeg={cfg.spreadDeg}
        perspectivePx={1100}
        depthPx={cfg.depthPx}
        tiltXDeg={cfg.tiltXDeg}
        activeLiftPx={22}
        activeScale={1.03}
        inactiveScale={0.94}
        springStiffness={280}
        springDamping={28}
        loop={true}
        autoAdvance={true}
        intervalMs={4000}
        pauseOnHover={true}
        showDots={true}
        renderCard={SoftSkillCard}
      />
    </div>
  );
}
