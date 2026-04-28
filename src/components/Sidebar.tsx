'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';
import { notificaciones } from '@/lib/mockData';

const navItems = [
  { section: 'Principal' },
  { href: '/admin',                  label: 'Dashboard',            icon: '⊞' },
  { section: 'Alumnos' },
  { href: '/admin/alumnos',          label: 'Lista de alumnos',     icon: '◫' },
  { href: '/admin/cartas',           label: 'Generación de cartas', icon: '◻' },
  { section: 'Gestión' },
  { href: '/admin/notificaciones',   label: 'Notificaciones',       icon: '◯', badge: true },
  { href: '/admin/reportes',         label: 'Reportes',             icon: '◈' },
  { href: '/admin/convenios',        label: 'Convenios',            icon: '◇' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const unread = notificaciones.filter(n => !n.leida).length;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logos}>
        <div className={styles.logoLeft}>
          <div className={styles.logoCircle}>
            GEM
          </div>
          <div className={styles.logoTextStack}>
            <span className={styles.logoLine1}>Gobierno del{'\n'}Estado de</span>
            <span className={styles.logoLine2}>MÉXICO</span>
          </div>
        </div>
        <div className={styles.logoDivider} />
        <div className={styles.logoRight}>Serv.{'\n'}Social</div>
      </div>

      <nav className={styles.nav}>
        {navItems.map((item, i) => {
          if ('section' in item) {
            return <div key={i} className={styles.navSection}>{item.section}</div>;
          }
          const isActive = item.href === '/admin'
            ? pathname === '/admin'
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${isActive ? styles.active : ''}`}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              {item.label}
              {item.badge && unread > 0 && (
                <span className={styles.badge}>{unread}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className={styles.footer}>
        <div className={styles.userRow}>
          <div className={styles.userAvatar}>A</div>
          <div>
            <div className={styles.userName}>Administrador</div>
            <div className={styles.userRole}>Control Escolar</div>
          </div>
        </div>
        <button className={styles.logoutBtn}>
          ✕ Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
