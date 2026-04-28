'use client';

import { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import { alumnos, convenios, observaciones as obsData } from '@/lib/mockData';
import type { EstadoDocumento, Observacion } from '@/types';

const DOC_ESTADO_LABEL: Record<EstadoDocumento, string> = {
  pendiente: 'Pendiente',
  subido: 'Subido',
  validado: 'Validado',
  rechazado: 'Rechazado',
};

const ESTADO_LABEL: Record<string, string> = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  aceptado: 'Aceptado',
  rechazado: 'Rechazado',
  activo: 'Activo',
  finalizado: 'Finalizado',
};

export default function AlumnoDetalle({ params }: { params: { id: string } }) {
  const alumno = alumnos.find(a => a.id === params.id);
  if (!alumno) notFound();

  const convenio = convenios.find(c => c.id === alumno.convenioId);
  const [obs, setObs] = useState<Observacion[]>(obsData.filter(o => o.alumnoId === params.id));
  const [newObs, setNewObs] = useState('');
  const [documentos, setDocumentos] = useState(alumno.documentos);

  const initials = `${alumno.nombre[0]}${alumno.apellidos[0]}`;
  const horasPct = Math.round((alumno.horasCompletadas / alumno.horasRequeridas) * 100);

  function toggleDoc(docId: string, estado: EstadoDocumento) {
    setDocumentos(prev => prev.map(d => d.id === docId ? { ...d, estado } : d));
  }

  function addObservacion() {
    if (!newObs.trim()) return;
    setObs(prev => [{
      id: `obs-${Date.now()}`,
      alumnoId: params.id,
      texto: newObs.trim(),
      autor: 'Administrador',
      fecha: new Date().toISOString().split('T')[0],
    }, ...prev]);
    setNewObs('');
  }

  return (
    <div>
      <Link href="/admin/alumnos" className={styles.backLink}>
        ← Regresar a lista de alumnos
      </Link>

      <div className={`card ${styles.profileHeader}`}>
        <div className={styles.avatar}>{initials}</div>
        <div className={styles.profileInfo}>
          <div className={styles.profileName}>{alumno.nombre} {alumno.apellidos}</div>
          <div className={styles.profileMeta}>
            {alumno.carrera} · {alumno.escuela} · Semestre {alumno.semestre}
          </div>
          <div className={styles.profileTags}>
            <span className={`badge badge-${alumno.estado}`}>{ESTADO_LABEL[alumno.estado]}</span>
            <span className="badge badge-pendiente">
              {alumno.tipoServicio === 'servicio_social' ? 'Servicio Social' : 'Prácticas Profesionales'}
            </span>
            <span className="badge badge-pendiente">Periodo {alumno.periodo}</span>
          </div>
        </div>
        <div className={styles.profileActions}>
          <Link href={`/admin/cartas?alumnoId=${alumno.id}`}>
            <button className="btn btn-primary">📄 Generar carta</button>
          </Link>
          <button className="btn btn-ghost">✏️ Editar</button>
        </div>
      </div>

      <div className={styles.gridLayout}>
        <div className={`card ${styles.section}`}>
          <h2 className="section-title">Información del alumno</h2>
          <div className={styles.infoGrid}>
            {[
              { label: 'Matrícula', value: alumno.matricula },
              { label: 'Email', value: alumno.email },
              { label: 'Teléfono', value: alumno.telefono },
              { label: 'Dependencia', value: alumno.dependencia ?? 'Sin asignar' },
              { label: 'Área', value: alumno.area ?? 'Sin asignar' },
              { label: 'Fecha inicio', value: alumno.fechaInicio ?? 'Por iniciar' },
              { label: 'Fecha fin', value: alumno.fechaFin ?? 'En curso' },
            ].map(item => (
              <div key={item.label} className={styles.infoItem}>
                <div className={styles.infoLabel}>{item.label}</div>
                <div className={styles.infoValue}>{item.value}</div>
              </div>
            ))}
          </div>

          <hr className="divider" />

          <h3 className="section-title">Progreso de horas</h3>
          <div className={styles.horasMeter}>
            <div className={styles.horasBar}>
              <div className={styles.horasFill} style={{ width: `${horasPct}%` }} />
            </div>
            <div className={styles.horasLabel}>
              {alumno.horasCompletadas} / {alumno.horasRequeridas} horas completadas ({horasPct}%)
            </div>
          </div>
        </div>

        <div className={`card ${styles.section}`}>
          <h2 className="section-title">Convenio vinculado</h2>
          {convenio ? (
            <div className={styles.convenioBox}>
              <div className={styles.convenioBoxIcon}>🏫</div>
              <div>
                <div className={styles.convenioBoxName}>{convenio.nombre}</div>
                <div className={styles.convenioBoxMeta}>Tipo: {convenio.tipoInstitucion}</div>
                <div className={styles.convenioBoxMeta}>Responsable: {convenio.responsable}</div>
                <div className={styles.convenioBoxMeta}>Vigencia: {convenio.vigencia}</div>
                <div style={{ marginTop: 8 }}>
                  <span className={`badge badge-${convenio.estado}`}>{convenio.estado}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.noConvenio}>
              ⚠️ Este alumno no tiene convenio vinculado. Asigna uno antes de generar la carta de aceptación.
            </div>
          )}
        </div>
      </div>

      <div className={`card ${styles.section}`} style={{ marginBottom: 24 }}>
        <h2 className="section-title">Documentación</h2>
        <div className={styles.docList}>
          {documentos.map(doc => (
            <div key={doc.id} className={styles.docItem}>
              <div className={styles.docIcon}>
                {doc.estado === 'validado' ? '✅' : doc.estado === 'subido' ? '📎' : doc.estado === 'rechazado' ? '❌' : '⏳'}
              </div>
              <div className={styles.docInfo}>
                <div className={styles.docName}>{doc.nombre}</div>
                <div className={styles.docDate}>
                  {doc.fechaSubida ? `Subido el ${doc.fechaSubida}` : 'No subido aún'}
                </div>
              </div>
              <span className={`badge badge-${doc.estado}`}>{DOC_ESTADO_LABEL[doc.estado]}</span>
              <div className={styles.docActions}>
                {doc.estado === 'subido' && (
                  <>
                    <button className="btn btn-success btn-sm" onClick={() => toggleDoc(doc.id, 'validado')}>
                      Validar
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => toggleDoc(doc.id, 'rechazado')}>
                      Rechazar
                    </button>
                  </>
                )}
                {doc.estado === 'validado' && (
                  <button className="btn btn-ghost btn-sm" onClick={() => toggleDoc(doc.id, 'subido')}>
                    Deshacer
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`card ${styles.section}`}>
        <h2 className="section-title">Observaciones</h2>
        <div className={styles.observacionForm}>
          <textarea
            className="form-textarea"
            placeholder="Escribe una observación sobre este alumno..."
            value={newObs}
            onChange={e => setNewObs(e.target.value)}
            rows={3}
          />
          <div>
            <button className="btn btn-primary" onClick={addObservacion} disabled={!newObs.trim()}>
              + Agregar observación
            </button>
          </div>
        </div>
        {obs.length > 0 ? (
          <div className={styles.observacionList}>
            {obs.map(o => (
              <div key={o.id} className={styles.observacionItem}>
                <div className={styles.obsText}>{o.texto}</div>
                <div className={styles.obsMeta}>{o.autor} · {o.fecha}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">💬</span>
            <p>Sin observaciones registradas</p>
          </div>
        )}
      </div>
    </div>
  );
}
