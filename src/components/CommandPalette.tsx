'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Command, Search, X } from 'lucide-react';
import { triggerResumeModal } from '@/components/ResumeModal';

interface CommandItem {
  label: string;
  detail: string;
  href?: string;
  external?: boolean;
  action?: 'resume-modal';
}

const commands: CommandItem[] = [
  { label: 'Preview embedded résumé', detail: 'Modal PDF', action: 'resume-modal' },
  { label: 'Go to selected work', detail: 'Work', href: '#work' },
  { label: 'View experience & credentials', detail: 'Experience', href: '#experience' },
  { label: 'Read published papers', detail: 'Publications', href: '#papers' },
  { label: 'Open research directions', detail: 'Research', href: '#research' },
  { label: 'Explore technical toolkit', detail: 'Skills', href: '#skills' },
  { label: 'About Adityavardhan', detail: 'About', href: '#about' },
  { label: 'Start a conversation', detail: 'Contact', href: '#contact' },
  { label: 'Download résumé PDF', detail: 'PDF', href: '/Adityavardhan_Jain.pdf', external: true },
  { label: 'Launch WikiCrawl', detail: 'Live project', href: 'https://wiki-crawl.vercel.app', external: true },
  { label: 'Open LinkAdin (Editorial Agent)', detail: 'Live app', href: 'https://link-adin.vercel.app', external: true },
  { label: 'LinkAdin source code', detail: 'GitHub', href: 'https://github.com/Adityavardhanjain/LinkAdin', external: true },
  { label: 'GitHub profile', detail: 'GitHub', href: 'https://github.com/adityavardhanjain', external: true },
  { label: 'LinkedIn profile', detail: 'LinkedIn', href: 'https://linkedin.com/in/adityavardhanjain', external: true },
  { label: 'Email Adityavardhan', detail: 'Email', href: 'mailto:jainadityavardhan@gmail.com' },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = () => {
    setOpen(false);
    setQuery('');
    setActiveIndex(0);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && dialogRef.current?.open) {
        event.preventDefault();
        dialogRef.current.close();
        closePalette();
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((current) => {
          if (current) {
            setQuery('');
            setActiveIndex(0);
          }
          return !current;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredCommands = commands.filter((item) =>
    `${item.label} ${item.detail}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const boundedIndex = filteredCommands.length
    ? Math.min(activeIndex, filteredCommands.length - 1)
    : 0;

  const executeItem = (item: CommandItem) => {
    closePalette();
    if (item.action === 'resume-modal') {
      triggerResumeModal();
      return;
    }
    if (!item.href) return;
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = item.href;
    }
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filteredCommands.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % filteredCommands.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = filteredCommands[boundedIndex];
      if (target) executeItem(target);
    }
  };

  return (
    <>
      <button
        className="palette-trigger"
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick navigation menu"
      >
        <Command size={14} aria-hidden="true" />
        <span>Quick find</span>
        <kbd>⌘K</kbd>
      </button>
      <dialog
        ref={dialogRef}
        className="command-dialog"
        aria-label="Quick navigation"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            dialogRef.current?.close();
            closePalette();
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          dialogRef.current?.close();
          closePalette();
        }}
        onClose={closePalette}
        onClick={(event) => {
          if (event.target === dialogRef.current) closePalette();
        }}
      >
        <div className="command-dialog__panel">
          <label className="command-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search commands</span>
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Jump to résumé, section, project, or link..."
            />
            <kbd>ESC</kbd>
            <button
              className="command-close"
              type="button"
              onClick={closePalette}
              aria-label="Close quick navigation"
            >
              <X size={17} />
            </button>
          </label>
          <nav className="command-list" aria-label="Quick destinations">
            {filteredCommands.length ? (
              filteredCommands.map((item, index) =>
                item.action ? (
                  <button
                    key={item.label}
                    type="button"
                    className={`command-list__btn${index === boundedIndex ? ' is-selected' : ''}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => executeItem(item)}
                  >
                    <span>{item.label}</span>
                    <small>{item.detail}</small>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className={index === boundedIndex ? 'is-selected' : undefined}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={closePalette}
                  >
                    <span>{item.label}</span>
                    <small>{item.detail}</small>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ),
              )
            ) : (
              <p className="command-empty">No matching destinations.</p>
            )}
          </nav>
          <div className="command-footer">
            <span>ADITYAVARDHAN JAIN</span>
            <span>↑↓ Navigate · ↵ Open</span>
          </div>
        </div>
      </dialog>
    </>
  );
}
