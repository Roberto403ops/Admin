'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { alumnos } from '@/lib/mockData';
import type { EstadoAlumno } from '@/types';

const FILTROS: { label: string; value: EstadoAlumno | 'todos' }[] = [
  { label: 'Todos', value: 'todos' },
  { label: 'Pendiente', value: 'pendiente' },
  { label: 'En revisión', value: 'en_revision' },
  { label: 'Aceptado', value: 'aceptado' },
  { label: 'Activo', value: 'activo' },
  { label: 'Finalizado', value: 'finalizado' },
];

const ESTADO_LABEL: Record<EstadoAlumno, string> = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  aceptado: 'Aceptado',
  rechazado: 'Rechazado',
  activo: 'Activo',
  finalizado: 'Finalizado',
};

const TIPO_LABEL = {
  servicio_social: 'Serv. Social',
  practicas_profesionales: 'Prácticas',
};

export default function AlumnosPage() {
  const [filtro, setFiltro] = useState<EstadoAlumno | 'todos'>('todos');
  const [busqueda, setBusqueda] = useState('');

  const lista = alumnos.filter(a => {
    const matchFiltro = filtro === 'todos' || a.estado === filtro;
    const term = busqueda.toLowerCase();
    const matchBusqueda = !term ||
      a.nombre.toLowerCase().includes(term) ||
      a.apellidos.toLowerCase().includes(term) ||
      a.matricula.includes(term) ||
      a.carrera.toLowerCase().includes(term) ||
      (a.dependencia?.toLowerCase().includes(term) ?? false);
    return matchFiltro && matchBusqueda;
  });

  return (
    <div>
      <h1 className="page-title">Alumnos</h1>
      <p className="page-subtitle">Gestión y validación de alumnos aceptados por coordinadores</p>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <span>🔍</span>
          <input
            placeholder="Buscar por nombre, matrícula, carrera..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
        </div>
        <div className={styles.filters}>
          {FILTROS.map(f => (
            <button
              key={f.value}
              className={`${styles.filterBtn} ${filtro === f.value ? styles.active : ''}`}
              onClick={() => setFiltro(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--gray-100)' }}>
          <span className={styles.summaryCount}>{lista.length}</span>
          <span className={styles.summary}> alumno{lista.length !== 1 ? 's' : ''} encontrado{lista.length !== 1 ? 's' : ''}</span>
        </div>
        <div className={styles.tableWrapper}>
          {lista.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">👤</span>
              <p>No se encontraron alumnos con los filtros aplicados</p>
            </div>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Alumno</th>
                  <th>Matrícula</th>
                  <th>Tipo</th>
                  <th>Dependencia</th>
                  <th>Estado</th>
                  <th>Documentos</th>
                  <th>Periodo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {lista.map(a => {
                  const docsOk = a.documentos.filter(d => d.estado === 'validado').length;
                  const docsTotal = a.documentos.length;
                  const pct = docsTotal > 0 ? Math.round((docsOk / docsTotal) * 100) : 0;

                  return (
                    <tr key={a.id}>
                      <td>
                        <div className={styles.alumnoName}>{a.nombre} {a.apellidos}</div>
                        <div className={styles.alumnoMeta}>{a.carrera}</div>
                      </td>
                      <td>{a.matricula}</td>
                      <td>
                        <span className={styles.tipoChip}>{TIPO_LABEL[a.tipoServicio]}</span>
                      </td>
                      <td>{a.dependencia ?? <span style={{ color: 'var(--gray-400)' }}>Sin asignar</span>}</td>
                      <td>
                        <span className={`badge badge-${a.estado}`}>{ESTADO_LABEL[a.estado]}</span>
                      </td>
                      <td>
                        <div className={styles.docsProgress}>
                          <div className={styles.docsBar}>
                            <div className={styles.docsBarFill} style={{ width: `${pct}%` }} />
                          </div>
                          <span className={styles.docsText}>{docsOk}/{docsTotal}</span>
                        </div>
                      </td>
                      <td>{a.periodo}</td>
                      <td>
                        <div className={styles.actions}>
                          <Link href={`/admin/alumnos/${a.id}`}>
                            <button className="btn btn-outline btn-sm">Ver</button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
