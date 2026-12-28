import { Reveal } from './Reveal.jsx';
import OptimizedTiltCard from './ui/optimized-tilt-card';

const services = [
  {
    title: 'Backend & APIs',
    image: '/fotos/backend.jpg',
    desc: 'Construção de sistemas robustos e escaláveis. APIs REST de alta performance com autenticação, segurança e arquitetura limpa.',
    tags: ['Node.js', 'Express', 'Django', 'Spring Boot', 'REST APIs', 'Java'],
  },
  {
    title: 'Frontend & Mobile',
    image: '/fotos/front-end.jpg',
    desc: 'Interfaces modernas, responsivas e animadas. Aplicações mobile cross-platform com foco em performance e experiência do usuário.',
    tags: ['React', 'React Native', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Banco de Dados & DevOps',
    image: '/fotos/devops.jpg',
    desc: 'Modelagem e otimização de dados, deploy em cloud e automação de infraestrutura. Do banco ao servidor em produção.',
    tags: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <div className="sec-header">
            <span className="sec-tag">gabryell@root:~$ cat skills.json</span>
            <h2 className="sec-title">O que eu <span className="italic">faço</span></h2>
            <p className="sec-desc">As áreas em que atuo e as ferramentas que uso para transformar ideias em realidade</p>
            <div className="sec-line"/>
          </div>
        </Reveal>

        <div className="services-grid">
          {services.map((s, i) => (
            <Reveal key={i} delay={i * 100}>
              <OptimizedTiltCard>
                <article className="service-card">
                  <div className="service-card-visual">
                    <img src={s.image} alt="" className="service-card-photo" loading="lazy" />
                    <span className="service-card-kicker">{s.title}</span>
                  </div>
                  <div className="service-card-content">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                  <div className="service-tags">
                    {s.tags.map(t => <span key={t} className="service-tag">{t}</span>)}
                  </div>
                  <div className="service-card-glare" aria-hidden="true" />
                </article>
              </OptimizedTiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
