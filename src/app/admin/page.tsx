import Link from 'next/link';
import styles from './page.module.css';
import { alumnos, notificaciones } from '@/lib/mockData';

export default function AdminDashboard() {
  const total = alumnos.length;
  const activos = alumnos.filter(a => a.estado === 'activo').length;
  const pendientes = alumnos.filter(a => a.estado === 'pendiente' || a.estado === 'en_revision').length;
  const finalizados = alumnos.filter(a => a.estado === 'finalizado').length;

  const unreadNotifs = notificaciones.filter(n => !n.leida);

  const alumnosActivos = alumnos.filter(a => a.estado === 'activo');

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Resumen general del módulo de servicio social y prácticas profesionales</p>

      <div className={styles.statsGrid}>
        <div className={`card ${styles.statCard}`}>
          <div className={`${styles.statIcon} ${styles.primary}`}>👥</div>
          <div className={styles.statInfo}>
            <div className={styles.statValue}>{total}</div>
            <div className={styles.statLabel}>Total de alumnos</div>
          </div>
        </div>
        <div className={`card ${styles.statCard}`}>
          <div className={`${styles.statIcon} ${styles.success}`}>✅</div>
          <div className={styles.statInfo}>
            <div className={styles.statValue}>{activos}</div>
            <div className={styles.statLabel}>Alumnos activos</div>
          </div>
        </div>
        <div className={`card ${styles.statCard}`}>
          <div className={`${styles.statIcon} ${styles.accent}`}>⏳</div>
          <div className={styles.statInfo}>
            <div className={styles.statValue}>{pendientes}</div>
            <div className={styles.statLabel}>Pendientes de revisión</div>
          </div>
        </div>
        <div className={`card ${styles.statCard}`}>
          <div className={`${styles.statIcon} ${styles.gray}`}>🎓</div>
          <div className={styles.statInfo}>
            <div className={styles.statValue}>{finalizados}</div>
            <div className={styles.statLabel}>Finalizados</div>
          </div>
        </div>
      </div>

      <div className={styles.grid2}>
        <div className={`card ${styles.recentSection}`}>
          <h2 className="section-title">Notificaciones recientes</h2>
          {unreadNotifs.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">✉️</span>
              <p>Sin notificaciones pendientes</p>
            </div>
          ) : (
            <div className={styles.activityList}>
              {unreadNotifs.slice(0, 4).map(n => (
                <div key={n.id} className={styles.activityItem}>
                  <div className={styles.activityIcon}>
                    {n.tipo === 'alerta' ? '⚠️' : n.tipo === 'comentario' ? '💬' : 'ℹ️'}
                  </div>
                  <div className={styles.activityBody}>
                    <div className={styles.activityTitle}>{n.titulo}</div>
                    <div className={styles.activityDesc}>{n.mensaje}</div>
                  </div>
                  <div className={styles.activityTime}>{n.fecha}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={`card ${styles.recentSection}`}>
          <h2 className="section-title">Acciones rápidas</h2>
          <div className={styles.quickActions}>
            {[
              { href: '/admin/alumnos', icon: '👥', label: 'Ver alumnos aceptados', desc: 'Revisar y validar expedientes' },
              { href: '/admin/cartas', icon: '📄', label: 'Generar carta de aceptación', desc: 'Servicio social o prácticas' },
              { href: '/admin/convenios', icon: '🤝', label: 'Ver convenios', desc: 'Verificar convenios existentes' },
              { href: '/admin/reportes', icon: '📈', label: 'Generar reporte', desc: 'Exportar datos en PDF' },
            ].map(item => (
              <Link key={item.href} href={item.href}>
                <button className={styles.quickAction}>
                  <span className={styles.quickActionIcon}>{item.icon}</span>
                  <div>
                    <div>{item.label}</div>
                    <div className={styles.quickActionDesc}>{item.desc}</div>
                  </div>
                </button>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className={`card ${styles.progressSection}`}>
        <h2 className="section-title">Progreso de alumnos activos</h2>
        {alumnosActivos.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📊</span>
            <p>No hay alumnos activos actualmente</p>
          </div>
        ) : (
          <div>
            {alumnosActivos.map(a => {
              const pct = Math.round((a.horasCompletadas / a.horasRequeridas) * 100);
              return (
                <div key={a.id} className={styles.progressItem}>
                  <div className={styles.progressHeader}>
                    <span className={styles.progressName}>
                      {a.nombre} {a.apellidos} — {a.dependencia}
                    </span>
                    <span className={styles.progressPct}>{pct}% ({a.horasCompletadas}/{a.horasRequeridas} hrs)</span>
                  </div>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
