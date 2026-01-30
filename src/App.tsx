import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code2, 
  Database, 
  Layout, 
  Lightbulb, 
  GitBranch, 
  Server,
  GraduationCap,
  Briefcase,
  Languages,
  Star,
  Zap,
  Cpu,
  Phone,
  Mail
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const strengthsRef = useRef<HTMLDivElement>(null);
  const interestsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      const nameLetters = nameRef.current?.querySelectorAll('.name-letter');
      if (nameLetters) {
        gsap.fromTo(nameLetters, 
          { 
            opacity: 0, 
            y: 30,
            rotateY: -90
          },
          { 
            opacity: 1, 
            y: 0,
            rotateY: 0,
            duration: 0.8,
            stagger: 0.04,
            ease: 'back.out(1.7)',
            delay: 0.3
          }
        );
      }

      // Role Badge Animation
      gsap.fromTo('.role-badge',
        { scale: 0, rotate: -10 },
        { scale: 1, rotate: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)', delay: 1.2 }
      );

      // Badge Triangle
      gsap.fromTo('.badge-triangle',
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out', delay: 1.5 }
      );

      // Contact Info
      gsap.fromTo('.contact-info',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 1.7 }
      );

      // Summary Section
      gsap.fromTo('.summary-border',
        { scaleY: 0 },
        { 
          scaleY: 1, 
          duration: 0.8, 
          ease: 'expo.out',
          scrollTrigger: {
            trigger: summaryRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.summary-text',
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: summaryRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Skills Section
      gsap.fromTo('.skills-header',
        { opacity: 0, x: -30 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.6, 
          ease: 'expo.out',
          scrollTrigger: {
            trigger: skillsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.skill-category',
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.5, 
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: skillsRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.skill-item-anim',
        { opacity: 0, x: -10 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.4, 
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: skillsRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Education Section
      gsap.fromTo('.timeline-line',
        { scaleY: 0 },
        { 
          scaleY: 1, 
          duration: 1, 
          ease: 'expo.out',
          scrollTrigger: {
            trigger: educationRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.education-card',
        { opacity: 0, x: 40 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.6, 
          ease: 'expo.out',
          scrollTrigger: {
            trigger: educationRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.focus-area',
        { opacity: 0, x: 20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.4, 
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: educationRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Projects Section
      gsap.fromTo('.projects-header',
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          ease: 'expo.out',
          scrollTrigger: {
            trigger: projectsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.project-card-anim',
        { opacity: 0, y: 30, rotateX: -10 },
        { 
          opacity: 1, 
          y: 0, 
          rotateX: 0,
          duration: 0.8, 
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: projectsRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.tech-tag-anim',
        { opacity: 0, scale: 0 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 0.3, 
          stagger: 0.03,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: projectsRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Strengths Section
      gsap.fromTo('.strength-item',
        { opacity: 0, x: -20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.4, 
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: strengthsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.language-item',
        { opacity: 0, x: 20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.4, 
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: strengthsRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Interests Section
      gsap.fromTo('.interest-tag-anim',
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.5, 
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: interestsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    });

    return () => ctx.revert();
  }, []);

  const splitName = (name: string) => {
    return name.split('').map((letter, index) => (
      <span 
        key={index} 
        className="name-letter inline-block"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {letter === ' ' ? '\u00A0' : letter}
      </span>
    ));
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      {/* Floating Background Accents */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[10%] left-[5%] w-16 h-16 rounded-full bg-[#f2c94c] opacity-[0.04] animate-[float_10s_ease-in-out_infinite]" />
        <div className="absolute top-[30%] right-[8%] w-12 h-12 bg-[#f2c94c] opacity-[0.03] animate-[float_12s_ease-in-out_infinite_reverse]" />
        <div className="absolute top-[60%] left-[10%] w-8 h-8 rounded-full bg-[#f2c94c] opacity-[0.05] animate-[float_8s_ease-in-out_infinite_1s]" />
        <div className="absolute bottom-[20%] right-[15%] w-20 h-20 bg-[#f2c94c] opacity-[0.02] animate-[float_15s_ease-in-out_infinite_0.5s]" />
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[50vh] flex items-center justify-center pt-16 pb-12 px-4 sm:px-8">
        <div className="max-w-4xl w-full text-center perspective-container">
          <div ref={nameRef} className="preserve-3d">
            <h1 className="font-['Montserrat'] text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[8px] text-black mb-2">
              {splitName('LUKA')}
            </h1>
            <h1 className="font-['Montserrat'] text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[6px] text-black mb-8">
              {splitName('AGHLEMASHVILI')}
            </h1>
          </div>
          
          <div className="relative inline-block mb-8">
            <div className="role-badge pulse">
              Backend / .NET Developer
            </div>
            <svg 
              className="badge-triangle absolute -left-3 top-1/2 -translate-y-1/2 w-4 h-4"
              viewBox="0 0 20 20"
            >
              <polygon 
                points="0,10 20,0 20,20" 
                fill="#f2c94c"
              />
            </svg>
          </div>

          {/* Contact Info */}
          <div className="contact-info flex flex-wrap justify-center gap-4 sm:gap-6">
            <a 
              href="tel:+995598598144" 
              className="flex items-center gap-2 text-[13px] text-[#4f4f4f] hover:text-black transition-colors duration-200 group"
            >
              <span className="w-8 h-8 rounded-full bg-[#f2c94c] flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Phone className="w-4 h-4 text-black" />
              </span>
              <span>+995 598 598 144</span>
            </a>
            <a 
              href="mailto:aghlemashvili2005@gmail.com" 
              className="flex items-center gap-2 text-[13px] text-[#4f4f4f] hover:text-black transition-colors duration-200 group"
            >
              <span className="w-8 h-8 rounded-full bg-[#f2c94c] flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Mail className="w-4 h-4 text-black" />
              </span>
              <span>aghlemashvili2005@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section ref={summaryRef} className="relative py-12 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="relative pl-6">
            <div className="summary-border absolute left-0 top-0 w-[3px] h-full bg-[#f2c94c] origin-top" />
            <p className="summary-text text-[14px] leading-[1.8] text-[#4f4f4f]">
              Computer Science student with hands-on experience in backend and full-stack development. 
              Strong foundation in databases, SQL, and modern web technologies, with practical knowledge 
              of .NET, Java, and JavaScript ecosystems. Motivated to grow in enterprise backend development, 
              microservices, and high-reliability systems, particularly in financial and large-scale environments.
            </p>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section ref={skillsRef} className="relative py-12 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="skills-header section-header breathe">Technical Skills</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Backend & Languages */}
            <div className="skill-category">
              <div className="flex items-center gap-2 mb-4">
                <Code2 className="w-5 h-5 text-[#f2c94c]" />
                <h3 className="subsection-header mb-0">Backend & Languages</h3>
              </div>
              <ul className="space-y-1">
                <li className="skill-item skill-item-anim">C# / .NET (ASP.NET Core basics, REST APIs)</li>
                <li className="skill-item skill-item-anim">Java</li>
                <li className="skill-item skill-item-anim">Node.js</li>
                <li className="skill-item skill-item-anim">SQL</li>
              </ul>
            </div>

            {/* Databases */}
            <div className="skill-category">
              <div className="flex items-center gap-2 mb-4">
                <Database className="w-5 h-5 text-[#f2c94c]" />
                <h3 className="subsection-header mb-0">Databases</h3>
              </div>
              <ul className="space-y-1">
                <li className="skill-item skill-item-anim">PostgreSQL</li>
                <li className="skill-item skill-item-anim">Relational database design</li>
                <li className="skill-item skill-item-anim">Query optimization and indexing (fundamentals)</li>
              </ul>
            </div>

            {/* Frontend */}
            <div className="skill-category">
              <div className="flex items-center gap-2 mb-4">
                <Layout className="w-5 h-5 text-[#f2c94c]" />
                <h3 className="subsection-header mb-0">Frontend</h3>
              </div>
              <ul className="space-y-1">
                <li className="skill-item skill-item-anim">React</li>
                <li className="skill-item skill-item-anim">JavaScript (ES6+)</li>
                <li className="skill-item skill-item-anim">TypeScript</li>
                <li className="skill-item skill-item-anim">HTML5, CSS3</li>
                <li className="skill-item skill-item-anim">Tailwind CSS</li>
              </ul>
            </div>

            {/* Concepts & Practices */}
            <div className="skill-category">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-[#f2c94c]" />
                <h3 className="subsection-header mb-0">Concepts & Practices</h3>
              </div>
              <ul className="space-y-1">
                <li className="skill-item skill-item-anim">RESTful API design</li>
                <li className="skill-item skill-item-anim">Client–server architecture</li>
                <li className="skill-item skill-item-anim">Basic microservices concepts</li>
                <li className="skill-item skill-item-anim">Software design fundamentals</li>
                <li className="skill-item skill-item-anim">Version control (Git)</li>
                <li className="skill-item skill-item-anim">Clean code principles</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section ref={educationRef} className="relative py-12 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-header breathe flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-[#f2c94c]" />
            Education
          </h2>
          
          <div className="relative pl-8">
            <div className="timeline-line" />
            <div className="education-card bg-[#fafafa] rounded-lg p-6 border border-[#e0e0e0]">
              <h3 className="font-['Montserrat'] text-[16px] font-bold text-black mb-1">
                Kutaisi International University (KIU)
              </h3>
              <p className="text-[14px] text-[#4f4f4f] mb-4">
                Bachelor's Degree in Computer Science <span className="italic">(in progress)</span>
              </p>
              
              <p className="text-[13px] font-semibold text-black mb-2">Relevant focus areas:</p>
              <ul className="space-y-2">
                <li className="focus-area flex items-center gap-2 text-[13px] text-[#4f4f4f]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f2c94c]" />
                  Algorithms and data structures
                </li>
                <li className="focus-area flex items-center gap-2 text-[13px] text-[#4f4f4f]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f2c94c]" />
                  Databases and information systems
                </li>
                <li className="focus-area flex items-center gap-2 text-[13px] text-[#4f4f4f]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f2c94c]" />
                  Software engineering principles
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} className="relative py-12 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="projects-header section-header breathe flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-[#f2c94c]" />
            Projects
          </h2>
          
          <div className="grid grid-cols-1 gap-6 perspective-container">
            {/* Project 1 */}
            <div className="project-card project-card-anim preserve-3d">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-['Montserrat'] text-[16px] font-bold text-black">
                    Gereader.com
                  </h3>
                  <p className="text-[13px] text-[#4f4f4f] italic">Full-stack web application</p>
                </div>
                <Server className="w-5 h-5 text-[#f2c94c]" />
              </div>
              
              <ul className="space-y-2 mb-4">
                <li className="text-[13px] text-[#4f4f4f] flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#f2c94c] mt-2 shrink-0" />
                  Designed and developed the complete website end-to-end
                </li>
                <li className="text-[13px] text-[#4f4f4f] flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#f2c94c] mt-2 shrink-0" />
                  Implemented backend services using Node.js with REST-style APIs
                </li>
                <li className="text-[13px] text-[#4f4f4f] flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#f2c94c] mt-2 shrink-0" />
                  Designed and managed PostgreSQL database schema and queries
                </li>
                <li className="text-[13px] text-[#4f4f4f] flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#f2c94c] mt-2 shrink-0" />
                  Built responsive and modern UI using React and Tailwind CSS
                </li>
              </ul>
              
              <div className="flex flex-wrap">
                <span className="tech-tag tech-tag-anim">Node.js</span>
                <span className="tech-tag tech-tag-anim">PostgreSQL</span>
                <span className="tech-tag tech-tag-anim">React</span>
                <span className="tech-tag tech-tag-anim">JavaScript (ES6+)</span>
                <span className="tech-tag tech-tag-anim">Tailwind CSS</span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card project-card-anim preserve-3d">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-['Montserrat'] text-[16px] font-bold text-black">
                    Shikriki.com
                  </h3>
                  <p className="text-[13px] text-[#4f4f4f] italic">Full-stack web platform</p>
                </div>
                <Cpu className="w-5 h-5 text-[#f2c94c]" />
              </div>
              
              <ul className="space-y-2 mb-4">
                <li className="text-[13px] text-[#4f4f4f] flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#f2c94c] mt-2 shrink-0" />
                  Developed the entire platform from scratch, including backend and frontend
                </li>
                <li className="text-[13px] text-[#4f4f4f] flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#f2c94c] mt-2 shrink-0" />
                  Designed relational database structure and wrote SQL queries
                </li>
                <li className="text-[13px] text-[#4f4f4f] flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#f2c94c] mt-2 shrink-0" />
                  Implemented authentication, core business logic, and UI components
                </li>
              </ul>
              
              <div className="flex flex-wrap">
                <span className="tech-tag tech-tag-anim">.NET / Node.js</span>
                <span className="tech-tag tech-tag-anim">PostgreSQL</span>
                <span className="tech-tag tech-tag-anim">JavaScript (ES6+)</span>
                <span className="tech-tag tech-tag-anim">HTML</span>
                <span className="tech-tag tech-tag-anim">CSS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Strengths & Languages Section */}
      <section ref={strengthsRef} className="relative py-12 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Additional Strengths */}
            <div>
              <h2 className="section-header breathe flex items-center gap-3">
                <Star className="w-5 h-5 text-[#f2c94c]" />
                Additional Strengths
              </h2>
              <ul className="space-y-3">
                <li className="strength-item flex items-start gap-3 text-[13px] text-[#4f4f4f]">
                  <Zap className="w-4 h-4 text-[#f2c94c] mt-0.5 shrink-0" />
                  Strong analytical and problem-solving skills
                </li>
                <li className="strength-item flex items-start gap-3 text-[13px] text-[#4f4f4f]">
                  <Zap className="w-4 h-4 text-[#f2c94c] mt-0.5 shrink-0" />
                  Ability to learn new technologies quickly
                </li>
                <li className="strength-item flex items-start gap-3 text-[13px] text-[#4f4f4f]">
                  <Zap className="w-4 h-4 text-[#f2c94c] mt-0.5 shrink-0" />
                  Comfortable working independently and taking ownership
                </li>
                <li className="strength-item flex items-start gap-3 text-[13px] text-[#4f4f4f]">
                  <Zap className="w-4 h-4 text-[#f2c94c] mt-0.5 shrink-0" />
                  Clear communication and collaboration mindset
                </li>
              </ul>
            </div>

            {/* Languages */}
            <div>
              <h2 className="section-header breathe flex items-center gap-3">
                <Languages className="w-5 h-5 text-[#f2c94c]" />
                Languages
              </h2>
              <ul className="space-y-3">
                <li className="language-item flex items-center justify-between text-[13px] text-[#4f4f4f] bg-white rounded-lg p-3 border border-[#e0e0e0]">
                  <span className="font-medium">Georgian</span>
                  <span className="text-[11px] uppercase tracking-wider text-[#f2c94c] font-semibold">Native</span>
                </li>
                <li className="language-item flex items-center justify-between text-[13px] text-[#4f4f4f] bg-white rounded-lg p-3 border border-[#e0e0e0]">
                  <span className="font-medium">English</span>
                  <span className="text-[11px] uppercase tracking-wider text-[#f2c94c] font-semibold">Professional</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section ref={interestsRef} className="relative py-12 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-header breathe flex items-center gap-3">
            <GitBranch className="w-5 h-5 text-[#f2c94c]" />
            Interests
          </h2>
          
          <div className="flex flex-wrap justify-center gap-2">
            <span className="interest-tag interest-tag-anim" style={{ animationDelay: '0s' }}>
              Backend architecture and system design
            </span>
            <span className="interest-tag interest-tag-anim" style={{ animationDelay: '0.5s' }}>
              High-performance and scalable systems
            </span>
            <span className="interest-tag interest-tag-anim" style={{ animationDelay: '1s' }}>
              Financial and data-driven software systems
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-4 sm:px-8 border-t border-[#e0e0e0]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-[3px] bg-[#f2c94c] mx-auto mb-4" />
          <p className="text-[12px] text-[#4f4f4f]">
            © {new Date().getFullYear()} Luka Aghlemashvili. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
