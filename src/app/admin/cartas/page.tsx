'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import styles from './page.module.css';
import { alumnos } from '@/lib/mockData';
import type { Alumno } from '@/types';

type TipoCarta = 'aceptacion' | 'finalizacion';

interface CartaGenerada {
  id: string;
  alumnoNombre: string;
  tipo: TipoCarta;
  fecha: string;
  folio: string;
}

const CARTAS_INICIALES: CartaGenerada[] = [
  { id: 'cg1', alumnoNombre: 'Luis Hernández García', tipo: 'aceptacion', fecha: '2026-04-23', folio: 'SS-2026-001' },
  { id: 'cg2', alumnoNombre: 'Daniela Flores Jiménez', tipo: 'finalizacion', fecha: '2026-04-10', folio: 'PP-2026-002' },
];

function CartasContent() {
  const searchParams = useSearchParams();
  const preselectedId = searchParams.get('alumnoId') ?? '';

  const [alumnoId, setAlumnoId] = useState(preselectedId);
  const [tipo, setTipo] = useState<TipoCarta>('aceptacion');
  const [generada, setGenerada] = useState(false);
  const [historial, setHistorial] = useState<CartaGenerada[]>(CARTAS_INICIALES);

  const alumno: Alumno | undefined = alumnos.find(a => a.id === alumnoId);

  useEffect(() => {
    if (preselectedId) setAlumnoId(preselectedId);
  }, [preselectedId]);

  const alumnosElegibles = alumnos.filter(a =>
    tipo === 'aceptacion'
      ? ['aceptado', 'en_revision'].includes(a.estado)
      : a.estado === 'activo' && a.horasCompletadas >= a.horasRequeridas
  );

  function handleGenerar() {
    if (!alumno) return;
    const folio = `${alumno.tipoServicio === 'servicio_social' ? 'SS' : 'PP'}-${new Date().getFullYear()}-${String(historial.length + 1).padStart(3, '0')}`;
    const nueva: CartaGenerada = {
      id: `cg-${Date.now()}`,
      alumnoNombre: `${alumno.nombre} ${alumno.apellidos}`,
      tipo,
      fecha: new Date().toISOString().split('T')[0],
      folio,
    };
    setHistorial(prev => [nueva, ...prev]);
    setGenerada(true);
  }

  const today = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div>
      <h1 className="page-title">Generación de Cartas</h1>
      <p className="page-subtitle">Genera cartas de aceptación o finalización para alumnos</p>

      <div className={styles.layout}>
        <div className={`card ${styles.formSection}`}>
          <h2 className="section-title">Configurar carta</h2>

          <div className="form-group">
            <label className="form-label">Tipo de carta</label>
            <select
              className="form-select"
              value={tipo}
              onChange={e => { setTipo(e.target.value as TipoCarta); setAlumnoId(''); setGenerada(false); }}
            >
              <option value="aceptacion">Carta de Aceptación</option>
              <option value="finalizacion">Carta de Finalización</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Seleccionar alumno</label>
            <select
              className="form-select"
              value={alumnoId}
              onChange={e => { setAlumnoId(e.target.value); setGenerada(false); }}
            >
              <option value="">-- Selecciona un alumno --</option>
              {alumnosElegibles.map(a => (
                <option key={a.id} value={a.id}>
                  {a.nombre} {a.apellidos} · {a.matricula}
                </option>
              ))}
            </select>
            {alumnosElegibles.length === 0 && (
              <p style={{ fontSize: 12, color: 'var(--warning)', marginTop: 6 }}>
                No hay alumnos elegibles para este tipo de carta.
              </p>
            )}
          </div>

          {alumno && (
            <div style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius-sm)', padding: 12, marginBottom: 16, border: '1px solid var(--gray-200)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray-500)', marginBottom: 6 }}>DATOS DEL ALUMNO</div>
              <div style={{ fontSize: 13, color: 'var(--gray-800)' }}><b>{alumno.nombre} {alumno.apellidos}</b></div>
              <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{alumno.carrera} · {alumno.escuela}</div>
              <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{alumno.dependencia ?? 'Sin dependencia'} · {alumno.area ?? ''}</div>
            </div>
          )}

          <button
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={!alumno}
            onClick={handleGenerar}
          >
            {generada ? '✅ Carta generada — regenerar' : '📄 Generar carta'}
          </button>

          <hr className="divider" />
          <h3 className="section-title">Historial reciente</h3>
          <div className={styles.historyList}>
            {historial.slice(0, 5).map(c => (
              <div key={c.id} className={styles.historyItem}>
                <div className={styles.historyIcon}>{c.tipo === 'aceptacion' ? '📄' : '🎓'}</div>
                <div className={styles.historyInfo}>
                  <div className={styles.historyName}>{c.alumnoNombre}</div>
                  <div className={styles.historyMeta}>
                    {c.tipo === 'aceptacion' ? 'Aceptación' : 'Finalización'} · Folio: {c.folio} · {c.fecha}
                  </div>
                </div>
                <button className="btn btn-ghost btn-sm">⬇</button>
              </div>
            ))}
          </div>
        </div>

        <div className={`card ${styles.previewSection}`}>
          <h2 className="section-title">Vista previa</h2>
          {!alumno ? (
            <div className={`${styles.previewBox} ${styles.empty}`}>
              <span style={{ fontSize: 48 }}>📄</span>
              <p>Selecciona un alumno para ver la vista previa de la carta</p>
            </div>
          ) : (
            <>
              <div className={styles.previewBox}>
                <div className={styles.letterFolio}>
                  Folio: {alumno.tipoServicio === 'servicio_social' ? 'SS' : 'PP'}-{new Date().getFullYear()}-PREVIEW
                </div>
                <div className={styles.letterHeader}>
                  <div className={styles.letterInst}>Instituto Tecnológico de Tepic</div>
                  <div className={styles.letterSub}>División de Estudios Profesionales · Control Escolar</div>
                </div>
                <div className={styles.letterTitle}>
                  {tipo === 'aceptacion'
                    ? `Carta de Aceptación de ${alumno.tipoServicio === 'servicio_social' ? 'Servicio Social' : 'Prácticas Profesionales'}`
                    : `Carta de Finalización de ${alumno.tipoServicio === 'servicio_social' ? 'Servicio Social' : 'Prácticas Profesionales'}`
                  }
                </div>
                <div className={styles.letterBody}>
                  <p>Tepic, Nayarit, a {today}.</p>
                  {tipo === 'aceptacion' ? (
                    <>
                      <p>
                        Por medio de la presente, la <b>División de Estudios Profesionales</b> del Instituto
                        Tecnológico de Tepic hace constar que el(la) alumno(a){' '}
                        <b>{alumno.nombre} {alumno.apellidos}</b>, con matrícula <b>{alumno.matricula}</b>,
                        estudiante de la carrera de <b>{alumno.carrera}</b>, ha sido <b>aceptado(a)</b> para
                        realizar su {alumno.tipoServicio === 'servicio_social' ? 'Servicio Social' : 'Prácticas Profesionales'}{' '}
                        en la dependencia <b>{alumno.dependencia ?? '[Dependencia]'}</b>,
                        área de <b>{alumno.area ?? '[Área]'}</b>.
                      </p>
                      <p>
                        La duración del programa comprende un total de <b>{alumno.horasRequeridas} horas</b>,
                        con inicio a partir del <b>{alumno.fechaInicio ?? 'fecha acordada'}</b>.
                      </p>
                      <p>
                        Se extiende la presente carta de aceptación para los fines que al interesado(a) convengan.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        Por medio de la presente, se hace constar que el(la) alumno(a){' '}
                        <b>{alumno.nombre} {alumno.apellidos}</b>, con matrícula <b>{alumno.matricula}</b>,
                        ha <b>concluido satisfactoriamente</b> su {alumno.tipoServicio === 'servicio_social' ? 'Servicio Social' : 'Prácticas Profesionales'}{' '}
                        en la dependencia <b>{alumno.dependencia ?? '[Dependencia]'}</b>.
                      </p>
                      <p>
                        El alumno completó un total de <b>{alumno.horasCompletadas} horas</b> requeridas,
                        del <b>{alumno.fechaInicio}</b> al <b>{alumno.fechaFin ?? today}</b>.
                      </p>
                      <p>
                        Se extiende la presente para los fines que al interesado(a) convengan.
                      </p>
                    </>
                  )}
                </div>
                <div className={styles.letterFirma}>
                  <div className={styles.letterFirmaLine} />
                  <div className={styles.letterFirmaNombre}>Mtro. Roberto González Ávila</div>
                  <div className={styles.letterFirmaCargo}>Jefe de Control Escolar</div>
                  <div className={styles.letterFirmaCargo}>Instituto Tecnológico de Tepic</div>
                </div>
              </div>
              <div className={styles.previewActions}>
                <button className="btn btn-success" onClick={handleGenerar}>
                  ✅ Confirmar y guardar
                </button>
                <button className="btn btn-outline">
                  ⬇ Descargar PDF
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CartasPage() {
  return (
    <Suspense>
      <CartasContent />
    </Suspense>
  );
}
