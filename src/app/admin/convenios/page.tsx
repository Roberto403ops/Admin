'use client';

import { useState } from 'react';
import styles from './page.module.css';
import { convenios, alumnos } from '@/lib/mockData';
import type { Convenio } from '@/types';

const ESTADO_LABEL: Record<Convenio['estado'], string> = {
  activo: 'Convenio Activo',
  vencido: 'Vencido',
  renovacion: 'En renovación',
};

export default function ConveniosPage() {
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState<Convenio['estado'] | 'todos'>('todos');

  const lista = convenios.filter(c => {
    const matchEstado = filtroEstado === 'todos' || c.estado === filtroEstado;
    const term = busqueda.toLowerCase();
    const matchBusqueda = !term ||
      c.nombre.toLowerCase().includes(term) ||
      c.tipoInstitucion.toLowerCase().includes(term) ||
      c.ubicacion.toLowerCase().includes(term) ||
      c.responsable.toLowerCase().includes(term);
    return matchEstado && matchBusqueda;
  });

  const totalActivos    = convenios.filter(c => c.estado === 'activo').length;
  const totalRenovacion = convenios.filter(c => c.estado === 'renovacion').length;
  const totalVencidos   = convenios.filter(c => c.estado === 'vencido').length;

  const alumnosActivos = (id: string) => alumnos.filter(a => a.convenioId === id).length;

  const badgeClass = (estado: Convenio['estado']) =>
    estado === 'activo'    ? styles.badgeActivo :
    estado === 'vencido'   ? styles.badgeVencido :
                             styles.badgeRenovacion;

  const barColor = (estado: Convenio['estado']) =>
    estado === 'vencido'    ? 'var(--danger)'  :
    estado === 'renovacion' ? 'var(--warning)' :
                              'var(--primary)';

  return (
    <div>
      <h1 className="page-title">Convenios</h1>
      <p className="page-subtitle">Instituciones educativas con convenio activo para servicio social y prácticas profesionales</p>

      <div className={styles.summaryRow}>
        <div className={styles.summaryPill}>🤝 {totalActivos} activos</div>
        <div className={styles.summaryPill}>🔄 {totalRenovacion} en renovación</div>
        <div className={styles.summaryPill}>❌ {totalVencidos} vencidos</div>
        <div className={styles.summaryPill}>🏫 {convenios.length} instituciones</div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <span style={{ fontSize: 14, color: 'var(--gray-400)' }}>🔍</span>
          <input
            placeholder="Buscar institución, tipo o ubicación..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
        </div>
        {(['todos', 'activo', 'renovacion', 'vencido'] as const).map(e => (
          <button
            key={e}
            className={`btn btn-sm ${filtroEstado === e ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setFiltroEstado(e)}
          >
            {e === 'todos' ? 'Todos' : ESTADO_LABEL[e as Convenio['estado']]}
          </button>
        ))}
        <button className="btn btn-primary btn-sm" style={{ marginLeft: 'auto' }}>+ Nuevo convenio</button>
      </div>

      {lista.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <span className="empty-icon">🏫</span>
            <p>No se encontraron instituciones con los filtros aplicados</p>
          </div>
        </div>
      ) : (
        <div className={styles.grid}>
          {lista.map(c => {
            const total   = c.statsServicioSocial + c.statsResidencia + c.statsPracticas;
            const activos = alumnosActivos(c.id);

            return (
              <div key={c.id} className={`card ${styles.convCard}`}>
                <div className={styles.convTop}>
                  <div className={styles.convInitials}>{c.iniciales}</div>
                  <span className={`${styles.convBadge} ${badgeClass(c.estado)}`}>
                    {ESTADO_LABEL[c.estado]}
                  </span>
                </div>

                <div className={styles.convName}>{c.nombre}</div>

                <div className={styles.convMetaRow}>
                  <span className={styles.convMeta}>🏛️ {c.tipoInstitucion}</span>
                  <span className={styles.convMetaDot}>·</span>
                  <span className={styles.convMeta}>📍 {c.ubicacion}</span>
                </div>

                <div className={styles.statsGrid}>
                  <div className={styles.statBox}>
                    <span className={styles.statNum}>{c.statsServicioSocial}</span>
                    <span className={styles.statLabel}>Serv. social</span>
                  </div>
                  <div className={styles.statBox}>
                    <span className={styles.statNum}>{c.statsResidencia}</span>
                    <span className={styles.statLabel}>Residencia</span>
                  </div>
                  <div className={styles.statBox}>
                    <span className={styles.statNum}>{c.statsPracticas}</span>
                    <span className={styles.statLabel}>Prácticas</span>
                  </div>
                </div>

                <div className={styles.convFooter}>
                  <span className={styles.totalLabel}>Total participantes</span>
                  <span className={styles.totalNum}>{total}</span>
                </div>

                <div className={styles.convActions}>
                  <span className={styles.activosLabel}>
                    {activos} alumno{activos !== 1 ? 's' : ''} activo{activos !== 1 ? 's' : ''}
                  </span>
                  <div className={styles.actionBtns}>
                    <button className="btn btn-outline btn-sm">Ver detalle</button>
                    {c.estado === 'vencido' && (
                      <button className="btn btn-primary btn-sm">Renovar</button>
                    )}
                  </div>
                </div>

                <div className={styles.convBar} style={{ background: barColor(c.estado) }} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
