'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, FileText, X, ZoomIn, ZoomOut } from 'lucide-react';

export const OPEN_RESUME_EVENT = 'open-resume-modal';

export function triggerResumeModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_RESUME_EVENT));
  }
}

export function ResumeTriggerButton({
  label = 'Preview résumé',
  className = 'text-link resume-trigger-btn',
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button type="button" className={className} onClick={triggerResumeModal}>
      <FileText size={14} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export default function ResumeModal() {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener(OPEN_RESUME_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_RESUME_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    setZoomed(false);
  };

  return (
    <dialog
      ref={dialogRef}
      className="resume-dialog"
      aria-label="Embedded Résumé — Adityavardhan Jain"
      onCancel={(event) => {
        event.preventDefault();
        dialogRef.current?.close();
        handleClose();
      }}
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) handleClose();
      }}
    >
      <div className="resume-dialog__panel">
        <header className="resume-dialog__header">
          <div className="resume-dialog__title">
            <FileText size={16} aria-hidden="true" />
            <span>ADITYAVARDHAN JAIN · RÉSUMÉ</span>
          </div>
          <div className="resume-dialog__actions">
            <button
              type="button"
              className="resume-dialog__action resume-dialog__zoom"
              onClick={() => setZoomed((current) => !current)}
              aria-label={zoomed ? 'Fit résumé to modal' : 'Zoom in résumé'}
            >
              {zoomed ? <ZoomOut size={14} aria-hidden="true" /> : <ZoomIn size={14} aria-hidden="true" />}
              <span>{zoomed ? 'Fit width' : 'Zoom'}</span>
            </button>
            <a
              href="/Adityavardhan_Jain.pdf"
              target="_blank"
              rel="noreferrer"
              className="resume-dialog__action"
            >
              Open PDF <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href="/Adityavardhan_Jain.pdf"
              download="Adityavardhan_Jain_Resume.pdf"
              className="resume-dialog__action resume-dialog__action--primary"
            >
              Download <ArrowDownToLine size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="resume-dialog__close"
              onClick={handleClose}
              aria-label="Close résumé preview"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        <div className="resume-dialog__body">
          {open && (
            <div className={`resume-sheet-wrap${zoomed ? ' is-zoomed' : ''}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/resume-preview.png"
                alt="Full 1-page résumé of Adityavardhan Jain"
                className="resume-sheet-img"
              />
            </div>
          )}
        </div>

        <footer className="resume-dialog__footer">
          <span>GOOGLE (gTECH ADS CX) · AI / ML · RESEARCH</span>
          <a href="/Adityavardhan_Jain.pdf" target="_blank" rel="noreferrer">
            Open selectable PDF in new tab <ArrowUpRight size={12} />
          </a>
        </footer>
      </div>
    </dialog>
  );
}
