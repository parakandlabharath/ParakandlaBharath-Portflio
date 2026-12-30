import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Code2,
  CornerDownLeft,
  FolderGit2,
  Hash,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  filterCommandItems,
  type CommandGroup,
  type CommandItem,
} from '../utils/githubStats';

interface CommandPaletteProps {
  open: boolean;
  items: CommandItem[];
  onClose: () => void;
}

const GROUP_ORDER: CommandGroup[] = ['Actions', 'Sections', 'Projects', 'Skills'];

export function CommandPalette({ open, items, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(
    () => filterCommandItems(items, query),
    [items, query]
  );

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
        return;
      }
      if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        const chosen = filtered[activeIndex];
        onClose();
        chosen.onSelect();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  const grouped = GROUP_ORDER.map((group) => ({
    group,
    entries: filtered.filter((item) => item.group === group),
  })).filter((section) => section.entries.length > 0);

  const renderIcon = (group: CommandGroup) => {
    if (group === 'Projects') return <FolderGit2 className="h-4 w-4 text-[#60A5FA]" />;
    if (group === 'Skills') return <Code2 className="h-4 w-4 text-[#FACC15]" />;
    if (group === 'Sections') return <Hash className="h-4 w-4 text-white/60" />;
    return <Sparkles className="h-4 w-4 text-emerald-400" />;
  };

  let runningIndex = 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="modal-fade-in fixed inset-0 z-[120] flex items-start justify-center bg-black/82 px-4 pt-[12vh]"
      onClick={onClose}
    >
      <div
        className="modal-scale-in w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B0D11] text-white shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-white/50" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, skill, section, or action..."
            aria-label="Search commands, projects, and skills"
            className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear command search"
              onClick={() => setQuery('')}
              className="rounded-md p-1 text-white/50 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-white/55">
            Esc
          </kbd>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {grouped.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-white/55">
              No matching projects, skills, or actions for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            grouped.map(({ group, entries }) => (
              <div key={group} className="mb-2 last:mb-0">
                <p className="px-3 py-1.5 text-[11px] font-semibold text-white/45">
                  {group}
                </p>
                <div role="listbox" aria-label={group}>
                  {entries.map((item) => {
                    const idx = runningIndex++;
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          onClose();
                          item.onSelect();
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#2563EB]/25 text-white'
                            : 'text-white/80 hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="shrink-0">{renderIcon(item.group)}</span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white">
                              {item.title}
                            </p>
                            <p className="truncate text-xs text-white/55">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        {isActive ? (
                          <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/25" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-[#080A0D] px-4 py-2 text-[11px] text-white/45">
          <span>Use ↑ ↓ to navigate · Enter to open</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
