'use client';

import { useState } from 'react';
import styles from './page.module.css';
import { vacantes as vacantesData } from '@/lib/mockData';
import type { Vacante, AreaVacante, ModalidadVacante } from '@/types';

type Tab = 'descripcion' | 'requisitos' | 'beneficios';

const AREAS: { id: AreaVacante | 'todas'; label: string }[] = [
  { id: 'todas',         label: 'Todas las áreas' },
  { id: 'ti',           label: 'Tecnologías de la Información' },
  { id: 'datos',        label: 'Análisis de Datos' },
  { id: 'comunicacion', label: 'Comunicación y Diseño' },
  { id: 'legal',        label: 'Derecho y Legislación' },
  { id: 'admin',        label: 'Administración y Gestión' },
];

const MODALIDADES: { id: ModalidadVacante | 'todas'; label: string; icon: string }[] = [
  { id: 'todas',      label: 'Todas',      icon: '⊞' },
  { id: 'presencial', label: 'Presencial', icon: '🖥️' },
  { id: 'remoto',     label: 'Remoto',     icon: '🌐' },
  { id: 'hibrido',    label: 'Híbrido',    icon: '⟳' },
];

const MODAL_LABEL: Record<ModalidadVacante, string> = {
  presencial: 'Presencial',
  remoto: 'Remoto',
  hibrido: 'Híbrido',
};

const AREA_LABEL: Record<AreaVacante, string> = {
  ti: 'Tecnologías de la Información',
  datos: 'Análisis de Datos',
  comunicacion: 'Comunicación y Diseño',
  legal: 'Derecho y Legislación',
  admin: 'Administración y Gestión',
};

export default function VacantesPage() {
  const [area,      setArea]      = useState<AreaVacante | 'todas'>('todas');
  const [modalidad, setModalidad] = useState<ModalidadVacante | 'todas'>('todas');
  const [selected,  setSelected]  = useState<Vacante | null>(null);
  const [tab,       setTab]       = useState<Tab>('descripcion');

  const lista = vacantesData.filter(v => {
    const matchArea = area === 'todas' || v.area === area;
    const matchMod  = modalidad === 'todas' || v.modalidad === modalidad;
    return matchArea && matchMod;
  });

  function select(v: Vacante) {
    setSelected(v);
    setTab('descripcion');
  }

  const totalVacantes = lista.reduce((s, v) => s + v.numVacantes, 0);

  return (
    <div className={styles.layout}>

      {/* ═══ Sidebar ═══ */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <span className={styles.logoEscudo}>🏛️</span>
          <div className={styles.logoCopy}>
            <span className={styles.logoGobierno}>GOBIERNO DEL ESTADO DE MÉXICO</span>
            <span className={styles.logoSlogan}>¡El poder de servir!</span>
          </div>
        </div>

        <nav className={styles.sidebarNav}>

          <div className={styles.filterGroup}>
            <p className={styles.groupLabel}>Áreas</p>
            {AREAS.map(a => (
              <button
                key={a.id}
                className={`${styles.navItem} ${area === a.id ? styles.navItemActive : ''}`}
                onClick={() => setArea(a.id as AreaVacante | 'todas')}
              >
                {area === a.id && <span className={styles.activeDot} />}
                {a.label}
              </button>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <p className={styles.groupLabel}>Modalidad</p>
            {MODALIDADES.map(m => (
              <button
                key={m.id}
                className={`${styles.navItem} ${modalidad === m.id ? styles.navItemActive : ''}`}
                onClick={() => setModalidad(m.id as ModalidadVacante | 'todas')}
              >
                {modalidad === m.id && <span className={styles.activeDot} />}
                <span className={styles.navIcon}>{m.icon}</span>
                {m.label}
              </button>
            ))}
          </div>

          <div className={styles.programaGroup}>
            <p className={styles.groupLabel}>Tipo de programa</p>
            <p className={styles.programaValue}>Servicio Social</p>
          </div>

        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userCard}>
            <div className={styles.userAvatar}>J</div>
            <div className={styles.userMeta}>
              <span className={styles.userName}>Juan Pérez García</span>
              <span className={styles.userRole}>Practicante</span>
            </div>
          </div>
          <button className={styles.logoutBtn}>
            <span>↪</span>
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* ═══ Lista ═══ */}
      <section className={styles.listPanel}>
        <div className={styles.listHeader}>
          <div>
            <h2 className={styles.listTitle}>Vacantes disponibles</h2>
            <p className={styles.listSubtitle}>Secretaría de Finanzas · Estado de México</p>
          </div>
          <div className={styles.listMeta}>
            <span className={styles.countBadge}>{totalVacantes} plazas</span>
            <button className={styles.sortBtn}>↕ Recientes</button>
          </div>
        </div>

        <div className={styles.cardList}>
          {lista.length === 0 ? (
            <div className={styles.emptyList}>
              <span className={styles.emptyListIcon}>🔍</span>
              <p>Sin resultados para los filtros aplicados</p>
            </div>
          ) : lista.map(v => (
            <div
              key={v.id}
              className={`${styles.vacCard} ${selected?.id === v.id ? styles.vacCardActive : ''}`}
              onClick={() => select(v)}
            >
              <div className={styles.vacCardInner}>
                <div className={styles.vacIconWrap}>💼</div>
                <div className={styles.vacInfo}>
                  <p className={styles.vacTitle}>{v.titulo}</p>
                  <p className={styles.vacSub}>{v.subdireccion}</p>
                  <div className={styles.vacTags}>
                    <span className={styles.tagSs}>Serv. Social</span>
                    <span className={styles.tagMod}>{MODAL_LABEL[v.modalidad]}</span>
                  </div>
                  <div className={styles.vacMetaGrid}>
                    <span>📅 {v.duracion}</span>
                    <span>📍 {v.ubicacion}</span>
                    <span>⏰ {v.horario}</span>
                  </div>
                </div>
              </div>
              <div className={styles.vacFooter}>
                <span className={styles.vacPlazas}>
                  <span className={styles.vacPlazasNum}>{v.numVacantes}</span> vacantes disponibles
                </span>
                <span className={styles.vacLink}>Ver detalles →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ Detalle ═══ */}
      <section className={styles.detailPanel}>
        {selected ? (
          <div className={styles.detailInner}>

            <div className={styles.detailTop}>
              <div className={styles.detailCrumb}>
                {selected.dependencia} › {AREA_LABEL[selected.area]}
              </div>
              <div className={styles.detailHeadRow}>
                <h1 className={styles.detailTitle}>{selected.titulo}</h1>
                <span className={styles.detailBadge}>Serv. Social</span>
              </div>
              <p className={styles.detailSub}>{selected.subdireccion}</p>

              <div className={styles.detailChips}>
                <span className={styles.chip}>📅 {selected.duracion}</span>
                <span className={styles.chip}>📍 {selected.ubicacion}</span>
                <span className={styles.chip}>⏰ {selected.horario.split('|')[1]?.trim() ?? selected.horario}</span>
                <span className={`${styles.chip} ${styles.chipVacantes}`}>
                  {selected.numVacantes} plazas disponibles
                </span>
              </div>

              <button className={styles.postularBtn}>Postularme ahora</button>
            </div>

            <div className={styles.tabs}>
              {(['descripcion', 'requisitos', 'beneficios'] as Tab[]).map(t => (
                <button
                  key={t}
                  className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}
                  onClick={() => setTab(t)}
                >
                  {t === 'descripcion' ? 'Descripción' : t === 'requisitos' ? 'Requisitos' : 'Beneficios'}
                </button>
              ))}
            </div>

            <div className={styles.tabPane}>
              {tab === 'descripcion' && (
                <>
                  <p className={styles.descText}>{selected.descripcion}</p>

                  <div className={styles.infoSection}>
                    <div className={styles.sectionLabel}>
                      <span className={styles.sectionDot} />
                      Actividades principales
                    </div>
                    <ul className={styles.dotList}>
                      {selected.actividades.map((a, i) => (
                        <li key={i}>{a}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.infoSection}>
                    <div className={styles.sectionLabel}>
                      <span className={styles.sectionDot} />
                      Detalles de la vacante
                    </div>
                    <div className={styles.infoGrid}>
                      <div className={styles.infoBox}>
                        <span className={styles.infoBoxLabel}>Horario</span>
                        <span className={styles.infoBoxValue}>
                          {selected.horario.split('|')[0].trim()}
                        </span>
                      </div>
                      <div className={styles.infoBox}>
                        <span className={styles.infoBoxLabel}>Modalidad</span>
                        <span className={styles.infoBoxValue}>{MODAL_LABEL[selected.modalidad]}</span>
                      </div>
                      <div className={styles.infoBox}>
                        <span className={styles.infoBoxLabel}>Ubicación</span>
                        <span className={styles.infoBoxValue}>{selected.ubicacion}</span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.infoSection}>
                    <div className={styles.sectionLabel}>
                      <span className={styles.sectionDot} />
                      Contacto
                    </div>
                    <a href={`mailto:${selected.contacto}`} className={styles.emailLink}>
                      {selected.contacto}
                    </a>
                  </div>

                  <p className={styles.disclaimer}>
                    Al postularte confirmas que cumples con los requisitos establecidos por la dependencia.
                  </p>
                </>
              )}

              {tab === 'requisitos' && (
                <ul className={styles.dotList}>
                  {selected.requisitos.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              )}

              {tab === 'beneficios' && (
                <ul className={styles.dotList}>
                  {selected.beneficios.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}
            </div>

          </div>
        ) : (
          <div className={styles.emptyDetail}>
            <div className={styles.emptyIllustration}>
              <span>💼</span>
            </div>
            <p className={styles.emptyTitle}>Elige una vacante para comenzar</p>
            <p className={styles.emptySubtitle}>
              Selecciona una opción del listado para ver todos los detalles, requisitos y postularte.
            </p>
          </div>
        )}
      </section>

    </div>
  );
}
