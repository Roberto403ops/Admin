'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';
import { notificaciones } from '@/lib/mockData';

const routeLabels: Record<string, string> = {
  '/admin':                'Dashboard',
  '/admin/alumnos':        'Lista de Alumnos',
  '/admin/cartas':         'Generación de Cartas',
  '/admin/notificaciones': 'Notificaciones',
  '/admin/reportes':       'Reportes',
  '/admin/convenios':      'Convenios',
};

export default function Header() {
  const pathname = usePathname();
  const unread = notificaciones.filter(n => !n.leida).length;

  const isDetail = pathname.match(/\/admin\/alumnos\/[^/]+/);
  const label = isDetail ? 'Detalle de Alumno' : (routeLabels[pathname] ?? 'Administración');

  const today = new Date().toLocaleDateString('es-MX', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <span className={styles.pageLabel}>{label}</span>
        <nav className={styles.breadcrumb}>
          <Link href="/admin" className={styles.breadcrumbLink}>Inicio</Link>
          {isDetail && (
            <>
              <span className={styles.breadcrumbSep}>›</span>
              <Link href="/admin/alumnos" className={styles.breadcrumbLink}>Alumnos</Link>
            </>
          )}
          {!isDetail && pathname !== '/admin' && (
            <>
              <span className={styles.breadcrumbSep}>›</span>
              <span className={styles.breadcrumbCurrent}>{label}</span>
            </>
          )}
          {isDetail && (
            <>
              <span className={styles.breadcrumbSep}>›</span>
              <span className={styles.breadcrumbCurrent}>Detalle</span>
            </>
          )}
        </nav>
      </div>
      <div className={styles.right}>
        <span className={styles.datePill}>{today}</span>
        <Link href="/admin/notificaciones">
          <button className={styles.notifBtn} title="Notificaciones">
            🔔
            {unread > 0 && <span className={styles.notifDot} />}
          </button>
        </Link>
      </div>
    </header>
  );
}
