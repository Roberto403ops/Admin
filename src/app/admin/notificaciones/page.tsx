'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { notificaciones as initData } from '@/lib/mockData';
import type { Notificacion, TipoNotificacion } from '@/types';

type Filtro = 'todas' | TipoNotificacion | 'no_leidas';

const FILTROS: { label: string; value: Filtro }[] = [
  { label: 'Todas', value: 'todas' },
  { label: 'No leídas', value: 'no_leidas' },
  { label: 'Alertas', value: 'alerta' },
  { label: 'Comentarios', value: 'comentario' },
  { label: 'Información', value: 'info' },
];

const TIPO_ICON: Record<TipoNotificacion, string> = {
  alerta: '⚠️',
  comentario: '💬',
  info: 'ℹ️',
};

const TIPO_LABEL: Record<TipoNotificacion, string> = {
  alerta: 'Alerta',
  comentario: 'Comentario',
  info: 'Información',
};

export default function NotificacionesPage() {
  const [notifs, setNotifs] = useState<Notificacion[]>(initData);
  const [filtro, setFiltro] = useState<Filtro>('todas');

  const lista = notifs.filter(n => {
    if (filtro === 'no_leidas') return !n.leida;
    if (filtro === 'todas') return true;
    return n.tipo === filtro;
  });

  const totalNoLeidas = notifs.filter(n => !n.leida).length;
  const totalAlertas = notifs.filter(n => n.tipo === 'alerta').length;

  function marcarLeida(id: string) {
    setNotifs(prev => prev.map(n => n.id === id ? { ...n, leida: true } : n));
  }

  function marcarTodasLeidas() {
    setNotifs(prev => prev.map(n => ({ ...n, leida: true })));
  }

  function eliminar(id: string) {
    setNotifs(prev => prev.filter(n => n.id !== id));
  }

  return (
    <div>
      <h1 className="page-title">Notificaciones</h1>
      <p className="page-subtitle">Centro de alertas y comentarios del sistema</p>

      <div className={styles.statsRow}>
        <div className={styles.statPill}>📬 {totalNoLeidas} sin leer</div>
        <div className={styles.statPill}>⚠️ {totalAlertas} alertas</div>
        <div className={styles.statPill}>📋 {notifs.length} total</div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.filterTabs}>
          {FILTROS.map(f => (
            <button
              key={f.value}
              className={`${styles.filterTab} ${filtro === f.value ? styles.active : ''}`}
              onClick={() => setFiltro(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
        {totalNoLeidas > 0 && (
          <button className={`btn btn-ghost btn-sm ${styles.markAll}`} onClick={marcarTodasLeidas}>
            ✓ Marcar todas como leídas
          </button>
        )}
      </div>

      <div className="card">
        {lista.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🔔</span>
            <p>No hay notificaciones en esta categoría</p>
          </div>
        ) : (
          <div className={styles.list}>
            {lista.map(n => (
              <div key={n.id} className={`${styles.item} ${!n.leida ? styles.unread : ''}`}>
                {!n.leida && <div className={styles.unreadDot} />}
                <div className={`${styles.iconBox} ${styles[n.tipo]}`}>
                  {TIPO_ICON[n.tipo]}
                </div>
                <div className={styles.body}>
                  <div className={styles.titleRow}>
                    <span className={styles.title}>{n.titulo}</span>
                    <span className={`badge badge-${n.tipo === 'alerta' ? 'en_revision' : n.tipo === 'comentario' ? 'aceptado' : 'pendiente'}`}>
                      {TIPO_LABEL[n.tipo]}
                    </span>
                  </div>
                  <div className={styles.message}>{n.mensaje}</div>
                  <div className={styles.meta}>
                    <span>📅 {n.fecha}</span>
                    {n.alumnoId && (
                      <Link href={`/admin/alumnos/${n.alumnoId}`} className={styles.alumnoLink}>
                        👤 {n.alumnoNombre}
                      </Link>
                    )}
                  </div>
                </div>
                <div className={styles.actions}>
                  {!n.leida && (
                    <button className="btn btn-ghost btn-sm" onClick={() => marcarLeida(n.id)} title="Marcar como leída">
                      ✓
                    </button>
                  )}
                  <button className="btn btn-ghost btn-sm" onClick={() => eliminar(n.id)} title="Eliminar">
                    🗑
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
