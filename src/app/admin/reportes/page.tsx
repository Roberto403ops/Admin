'use client';

import { useState } from 'react';
import styles from './page.module.css';
import { alumnos } from '@/lib/mockData';

const COLORES = ['#2563eb', '#16a34a', '#d97706', '#0891b2', '#7c3aed', '#db2777'];

export default function ReportesPage() {
  const [periodo, setPeriodo] = useState('todos');

  const lista = periodo === 'todos' ? alumnos : alumnos.filter(a => a.periodo === periodo);
  const periodos = [...new Set(alumnos.map(a => a.periodo))].sort().reverse();

  const activos = lista.filter(a => a.estado === 'activo').length;
  const finalizados = lista.filter(a => a.estado === 'finalizado').length;
  const pendientes = lista.filter(a => ['pendiente', 'en_revision'].includes(a.estado)).length;

  // Por escuela
  const porEscuela = Object.entries(
    lista.reduce<Record<string, number>>((acc, a) => {
      acc[a.escuela] = (acc[a.escuela] ?? 0) + 1;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

  // Por tipo
  const porTipo = [
    { label: 'Servicio Social', valor: lista.filter(a => a.tipoServicio === 'servicio_social').length },
    { label: 'Prácticas Profesionales', valor: lista.filter(a => a.tipoServicio === 'practicas_profesionales').length },
  ];

  // Periodos con mayor ingreso
  const porPeriodo = Object.entries(
    alumnos.reduce<Record<string, number>>((acc, a) => {
      acc[a.periodo] = (acc[a.periodo] ?? 0) + 1;
      return acc;
    }, {})
  ).sort((a, b) => a[0].localeCompare(b[0]));

  const maxPeriodo = Math.max(...porPeriodo.map(([, v]) => v));

  // Por estado
  const porEstado = [
    { label: 'Activos', valor: alumnos.filter(a => a.estado === 'activo').length, color: '#16a34a' },
    { label: 'Pendientes', valor: alumnos.filter(a => a.estado === 'pendiente').length, color: '#64748b' },
    { label: 'En revisión', valor: alumnos.filter(a => a.estado === 'en_revision').length, color: '#d97706' },
    { label: 'Aceptados', valor: alumnos.filter(a => a.estado === 'aceptado').length, color: '#0891b2' },
    { label: 'Finalizados', valor: alumnos.filter(a => a.estado === 'finalizado').length, color: '#475569' },
  ];
  const maxEstado = Math.max(...porEstado.map(e => e.valor));

  return (
    <div>
      <h1 className="page-title">Reportes</h1>
      <p className="page-subtitle">Estadísticas y reportes del módulo de servicio social y prácticas</p>

      <div className={styles.reportActions}>
        <div>
          <select
            className="form-select"
            style={{ width: 'auto' }}
            value={periodo}
            onChange={e => setPeriodo(e.target.value)}
          >
            <option value="todos">Todos los periodos</option>
            {periodos.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <button className="btn btn-primary">⬇ Descargar PDF</button>
        <button className="btn btn-ghost">📊 Exportar Excel</button>
      </div>

      <div className={styles.grid4}>
        {[
          { label: 'Total de alumnos', value: lista.length, icon: '👥' },
          { label: 'Alumnos activos', value: activos, icon: '✅' },
          { label: 'Pendientes / En revisión', value: pendientes, icon: '⏳' },
          { label: 'Finalizados', value: finalizados, icon: '🎓' },
        ].map(m => (
          <div key={m.label} className={`card ${styles.metricCard}`}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{m.icon}</div>
            <div className={styles.metricValue}>{m.value}</div>
            <div className={styles.metricLabel}>{m.label}</div>
          </div>
        ))}
      </div>

      <div className={styles.grid2}>
        <div className={`card ${styles.chartSection}`}>
          <h2 className="section-title">Alumnos por escuela</h2>
          <div className={styles.barChart}>
            {porEscuela.map(([escuela, val], i) => (
              <div key={escuela} className={styles.barRow}>
                <div className={styles.barLabel} title={escuela}>{escuela}</div>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${Math.round((val / lista.length) * 100)}%`, background: COLORES[i % COLORES.length] }}
                  >
                    {val > 1 && val}
                  </div>
                </div>
                <div className={styles.barValue}>{val}</div>
              </div>
            ))}
            {porEscuela.length === 0 && (
              <div className="empty-state"><p>Sin datos</p></div>
            )}
          </div>
        </div>

        <div className={`card ${styles.chartSection}`}>
          <h2 className="section-title">Por estado de alumno</h2>
          <div className={styles.barChart}>
            {porEstado.filter(e => e.valor > 0).map(e => (
              <div key={e.label} className={styles.barRow}>
                <div className={styles.barLabel}>{e.label}</div>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${Math.round((e.valor / Math.max(maxEstado, 1)) * 100)}%`, background: e.color }}
                  />
                </div>
                <div className={styles.barValue}>{e.valor}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.grid2}>
        <div className={`card ${styles.chartSection}`}>
          <h2 className="section-title">Periodos con mayor ingreso</h2>
          <div className={styles.periodChart}>
            {porPeriodo.map(([p, v]) => (
              <div key={p} className={styles.periodBar}>
                <div className={styles.periodValue}>{v}</div>
                <div
                  className={styles.periodFill}
                  style={{ height: `${Math.round((v / maxPeriodo) * 90)}px` }}
                />
                <div className={styles.periodLabel}>{p}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={`card ${styles.chartSection}`}>
          <h2 className="section-title">Tipo de servicio</h2>
          <div className={styles.barChart} style={{ marginTop: 16 }}>
            {porTipo.map((t, i) => (
              <div key={t.label} className={styles.barRow}>
                <div className={styles.barLabel}>{t.label}</div>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{
                      width: lista.length ? `${Math.round((t.valor / lista.length) * 100)}%` : '0%',
                      background: COLORES[i],
                    }}
                  />
                </div>
                <div className={styles.barValue}>{t.valor}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--gray-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            Detalle: Alumnos en dependencias
          </h2>
          <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>{lista.filter(a => a.estado === 'activo').length} activos</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Alumno</th>
                <th>Carrera / Escuela</th>
                <th>Tipo</th>
                <th>Dependencia</th>
                <th>Estado</th>
                <th>Progreso horas</th>
                <th>Periodo</th>
              </tr>
            </thead>
            <tbody>
              {lista.map(a => {
                const pct = Math.round((a.horasCompletadas / a.horasRequeridas) * 100);
                return (
                  <tr key={a.id}>
                    <td><b>{a.nombre} {a.apellidos}</b></td>
                    <td style={{ fontSize: 12 }}>{a.carrera}<br /><span style={{ color: 'var(--gray-400)' }}>{a.escuela}</span></td>
                    <td style={{ fontSize: 12 }}>{a.tipoServicio === 'servicio_social' ? 'Serv. Social' : 'Prácticas'}</td>
                    <td>{a.dependencia ?? '—'}</td>
                    <td><span className={`badge badge-${a.estado}`}>{a.estado.replace('_', ' ')}</span></td>
                    <td>
                      <div className={styles.progress}>
                        <div className={styles.progressBar}>
                          <div className={styles.progressFill} style={{ width: `${pct}%` }} />
                        </div>
                        <span style={{ fontSize: 11, color: 'var(--gray-500)', whiteSpace: 'nowrap' }}>{pct}%</span>
                      </div>
                    </td>
                    <td>{a.periodo}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
