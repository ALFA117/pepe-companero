'use client';

/**
 * Presentación de 4 diapositivas en un lienzo 16:9 que se ajusta a la pantalla.
 * Se navega con las flechas, la barra espaciadora, los botones o deslizando.
 */
import { ChevronLeft, ChevronRight, Maximize } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

function Problema() {
  return (
    <section className="dia oscuro con-pie" aria-label="Problemática">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-esquina" src="/slides/pepe.png" alt="Logo de Pepe, un ajolote" />
      <div className="cabeza anim" style={{ width: 'calc(1360 * var(--u))' }}>
        <p className="eyebrow">PROBLEMÁTICA</p>
        <h2>En México, la mayoría de los jóvenes no alcanza el mínimo</h2>
      </div>
      <div className="stats">
        <div className="stat anim" style={{ '--i': 1 } as React.CSSProperties}>
          <p className="num">34 %</p>
          <p className="etq">alcanza el mínimo en matemáticas</p>
          <p className="comp">Promedio OCDE: 69 %</p>
        </div>
        <div className="stat anim" style={{ '--i': 2 } as React.CSSProperties}>
          <p className="num">53 %</p>
          <p className="etq">alcanza el mínimo en lectura</p>
          <p className="comp">Promedio OCDE: 74 %</p>
        </div>
        <div className="stat anim" style={{ '--i': 3 } as React.CSSProperties}>
          <p className="titulo-ia">Y ahora, la IA da la respuesta</p>
          <p className="etq">Cualquier alumno le pide la respuesta a una IA y la copia sin entenderla.</p>
        </div>
      </div>
      <p className="cierre anim" style={{ '--i': 4 } as React.CSSProperties}>
        El maestro, con 40 alumnos o más, no sabe quién aprendió de verdad.
      </p>
      <p className="pie">Fuente: OCDE, PISA 2022, nota de país de México.</p>
    </section>
  );
}

const PASOS = [
  { t: 'El alumno corrige', d: 'Pepe resuelve con un error típico, por WhatsApp o en la web. Para corregirlo hay que entender.' },
  { t: 'Nunca da la respuesta', d: 'Si el alumno se atora, Pepe baja por una escalera de ayuda del 0 al 4. Ese escalón es su nivel real.' },
  { t: 'El maestro ve todo', d: 'Un panel muestra el nivel de cada alumno, en qué se atora el grupo y quién necesita atención hoy.' },
];

function Solucion() {
  return (
    <section className="dia" aria-label="Solución">
      <div className="cabeza anim">
        <p className="eyebrow">SOLUCIÓN</p>
        <h2>Pepe se equivoca a propósito</h2>
      </div>
      <div className="dos">
        <div className="pasos">
          {PASOS.map((p, i) => (
            <div key={p.t} className="paso anim" style={{ '--i': i + 1 } as React.CSSProperties}>
              <p className="n" aria-hidden>
                {i + 1}
              </p>
              <div className="cuerpo">
                <h3>{p.t}</h3>
                <p className="txt">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="foto anim"
          style={{ '--i': 2 } as React.CSSProperties}
          src="/slides/hero.jpg"
          alt="Pepe en una laptop (página de inicio) y en un celular (chat con Pepe)"
        />
      </div>
    </section>
  );
}

const ESTUDIOS = [
  {
    t: 'Aprender enseñando',
    d: 'Explicarle a un compañero hace que el alumno se esfuerce más y entienda mejor (efecto protégé).',
    f: 'Chase et al., 2009',
  },
  {
    t: 'Aprender de los errores',
    d: 'Encontrar y corregir errores en ejemplos resueltos mejora el aprendizaje en matemáticas.',
    f: 'Adams et al., 2014',
  },
  {
    t: 'El celular ya está ahí',
    d: '83.1 % de la población de México usa internet, y el celular es su principal dispositivo.',
    f: 'INEGI, ENDUTIH 2024',
  },
];

const CIFRAS = [
  { n: '395', e: 'pruebas automáticas del motor' },
  { n: '29/29', e: 'casos correctos del Juez IA' },
  { n: '~10 ¢', e: 'de peso de IA por reto' },
];

function Investigacion() {
  return (
    <section className="dia menta" aria-label="Investigación">
      <div className="cabeza anim">
        <p className="eyebrow">INVESTIGACIÓN</p>
        <h2>En qué nos basamos</h2>
      </div>
      <div className="tarjetas">
        {ESTUDIOS.map((e, i) => (
          <div key={e.t} className="tarjeta anim" style={{ '--i': i + 1 } as React.CSSProperties}>
            <h3>{e.t}</h3>
            <p className="txt">{e.d}</p>
            <p className="fuente">{e.f}</p>
          </div>
        ))}
      </div>
      <div className="medido anim" style={{ '--i': 4 } as React.CSSProperties}>
        <p className="eyebrow">LO QUE YA MEDIMOS</p>
        <div className="cifras">
          {CIFRAS.map((c) => (
            <div key={c.n} className="cifra">
              <p className="num">{c.n}</p>
              <p className="etq">{c.e}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const EQUIPO = [
  { nombre: 'ALFA', rol: 'Full-stack e IA', foto: '/slides/alfa.jpg' },
  { nombre: 'Diego', rol: 'Video y pitch', foto: '/slides/diego.jpg' },
  { nombre: 'Morita', rol: 'Diseño', foto: '/slides/morita.jpg' },
];

function Equipo() {
  return (
    <section className="dia acento" aria-label="Team">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-equipo" src="/slides/pepe.png" alt="Logo de Pepe" />
      <div className="cabeza anim">
        <p className="eyebrow">TEAM</p>
        <h2>Somos 3</h2>
      </div>
      <div className="equipo">
        {EQUIPO.map(({ nombre, rol, foto }, i) => (
          <div key={nombre} className="miembro anim" style={{ '--i': i + 1 } as React.CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="avatar" src={foto} alt={`Foto de ${nombre}`} />
            <h3>{nombre}</h3>
            <p className="rol">{rol}</p>
          </div>
        ))}
      </div>
      <p className="frase anim" style={{ '--i': 4 } as React.CSSProperties}>
        Pepe no le hace la tarea al alumno: lo hace pensar.
      </p>
      <div className="ligas anim" style={{ '--i': 5 } as React.CSSProperties}>
        <p>Pruébalo: pepe-companero.vercel.app</p>
        <p>Videos: pepe-companero.vercel.app/demo</p>
      </div>
    </section>
  );
}

const DIAPOSITIVAS: { titulo: string; contenido: ReactNode }[] = [
  { titulo: 'Problemática', contenido: <Problema /> },
  { titulo: 'Solución', contenido: <Solucion /> },
  { titulo: 'Investigación', contenido: <Investigacion /> },
  { titulo: 'Team', contenido: <Equipo /> },
];

export function Presentacion() {
  const [actual, setActual] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  const toqueX = useRef<number | null>(null);
  const total = DIAPOSITIVAS.length;

  const ir = useCallback((i: number) => setActual(Math.max(0, Math.min(total - 1, i))), [total]);

  useEffect(() => {
    function tecla(e: KeyboardEvent) {
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) {
        e.preventDefault();
        setActual((a) => Math.min(total - 1, a + 1));
      } else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) {
        e.preventDefault();
        setActual((a) => Math.max(0, a - 1));
      } else if (e.key === 'Home') setActual(0);
      else if (e.key === 'End') setActual(total - 1);
    }
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [total]);

  function pantallaCompleta() {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void raiz.current?.requestFullscreen?.();
  }

  return (
    <div
      ref={raiz}
      className="presentacion"
      onTouchStart={(e) => (toqueX.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const inicio = toqueX.current;
        const fin = e.changedTouches[0]?.clientX;
        if (inicio == null || fin == null) return;
        if (fin - inicio < -50) ir(actual + 1);
        else if (fin - inicio > 50) ir(actual - 1);
      }}
    >
      <h1 className="sr-only">Presentación de Pepe</h1>
      <div className="escenario" aria-live="polite">
        <div key={actual} className="lienzo">
          {DIAPOSITIVAS[actual]!.contenido}
        </div>
      </div>
      <nav className="controles" aria-label="Diapositivas">
        <button type="button" onClick={() => ir(actual - 1)} disabled={actual === 0} aria-label="Anterior">
          <ChevronLeft aria-hidden />
        </button>
        <div className="puntos">
          {DIAPOSITIVAS.map((d, i) => (
            <button
              key={d.titulo}
              type="button"
              className={i === actual ? 'punto activo' : 'punto'}
              onClick={() => ir(i)}
              aria-label={`${i + 1}. ${d.titulo}`}
              aria-current={i === actual ? 'step' : undefined}
            />
          ))}
        </div>
        <span className="contador">
          {actual + 1} / {total}
        </span>
        <button type="button" onClick={() => ir(actual + 1)} disabled={actual === total - 1} aria-label="Siguiente">
          <ChevronRight aria-hidden />
        </button>
        <button type="button" onClick={pantallaCompleta} aria-label="Pantalla completa">
          <Maximize aria-hidden />
        </button>
      </nav>
    </div>
  );
}
