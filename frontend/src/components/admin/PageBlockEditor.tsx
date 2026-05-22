'use client';

import { useState } from 'react';
import {
    ArrowUp,
    ArrowDown,
    Trash2,
    Plus,
    ChevronDown,
    ChevronRight,
    Type,
    LayoutList,
    BarChart3,
    HelpCircle,
    Megaphone,
    FileText,
} from 'lucide-react';
import type { ContentBlock } from '../../lib/types';


interface PageBlockEditorProps {
    blocks: ContentBlock[];
    onChange: (next: ContentBlock[]) => void;
    localeLabel: string;
}

const BLOCK_META: Record<
    ContentBlock['type'],
    { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
    hero: { label: 'Hero', icon: Type },
    features: { label: 'Features', icon: LayoutList },
    stats: { label: 'Stats', icon: BarChart3 },
    faq: { label: 'FAQ', icon: HelpCircle },
    cta: { label: 'CTA', icon: Megaphone },
    richText: { label: 'Rich text', icon: FileText },
};

function createBlock(type: ContentBlock['type']): ContentBlock {
    switch (type) {
        case 'hero':
            return { type: 'hero', eyebrow: '', title: 'New hero title', subtitle: '' };
        case 'features':
            return {
                type: 'features',
                title: 'Features',
                items: [{ title: 'Feature one', description: '' }],
            };
        case 'stats':
            return {
                type: 'stats',
                title: 'By the numbers',
                items: [{ label: 'Label', value: '0' }],
            };
        case 'faq':
            return {
                type: 'faq',
                title: 'Frequently asked questions',
                items: [{ question: 'New question?', answer: '' }],
            };
        case 'cta':
            return {
                type: 'cta',
                title: 'Ready to talk?',
                description: '',
                cta: { label: 'Contact us', href: '/en/contact' },
            };
        case 'richText':
            return { type: 'richText', html: '<p>New paragraph.</p>' };
    }
}

export function PageBlockEditor({
                                    blocks,
                                    onChange,
                                    localeLabel,
                                }: PageBlockEditorProps) {
    const [addOpen, setAddOpen] = useState(false);
    const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

    const move = (idx: number, dir: -1 | 1): void => {
        const target = idx + dir;
        if (target < 0 || target >= blocks.length) return;
        const next = blocks.slice();
        [next[idx], next[target]] = [next[target], next[idx]];
        onChange(next);
        setExpandedIdx(target);
    };

    const remove = (idx: number): void => {
        const next = blocks.slice();
        next.splice(idx, 1);
        onChange(next);
        if (expandedIdx === idx) setExpandedIdx(null);
    };

    const add = (type: ContentBlock['type']): void => {
        const next = [...blocks, createBlock(type)];
        onChange(next);
        setAddOpen(false);
        setExpandedIdx(next.length - 1);
    };

    const updateAt = (idx: number, block: ContentBlock): void => {
        const next = blocks.slice();
        next[idx] = block;
        onChange(next);
    };

    return (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-300">
                        {localeLabel} blocks
                    </h3>
                    <p className="mt-0.5 text-[11px] text-ink-500">
                        Add, reorder, edit and delete content blocks for this locale.
                    </p>
                </div>
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setAddOpen((o) => !o)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-glow-brand transition-colors hover:bg-brand-400"
                    >
                        <Plus className="size-3.5" />
                        Add block
                    </button>
                    {addOpen && (
                        <div
                            className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-xl border border-white/10 bg-ink-950 shadow-2xl"
                            onMouseLeave={() => setAddOpen(false)}
                        >
                            {(Object.keys(BLOCK_META) as ContentBlock['type'][]).map((type) => {
                                const Meta = BLOCK_META[type].icon;
                                return (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => add(type)}
                                        className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-xs font-medium text-ink-200 transition-colors hover:bg-white/5 hover:text-white"
                                    >
                                        <Meta className="size-3.5 text-brand-300" />
                                        {BLOCK_META[type].label}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {blocks.length === 0 ? (
                <div className="rounded-lg border border-dashed border-white/10 p-8 text-center text-xs text-ink-500">
                    No blocks yet. Use <span className="font-semibold text-ink-300">Add block</span> to start composing this page.
                </div>
            ) : (
                <ul className="space-y-2">
                    {blocks.map((block, idx) => {
                        const Meta = BLOCK_META[block.type].icon;
                        const expanded = expandedIdx === idx;
                        return (
                            <li
                                key={idx}
                                className="overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.02]"
                            >
                                <div className="flex items-center gap-2 px-3 py-2.5">
                                    <button
                                        type="button"
                                        onClick={() => setExpandedIdx(expanded ? null : idx)}
                                        className="flex flex-1 items-center gap-2.5 text-left"
                                        aria-expanded={expanded}
                                    >
                                        {expanded ? (
                                            <ChevronDown className="size-4 text-ink-400" />
                                        ) : (
                                            <ChevronRight className="size-4 text-ink-400" />
                                        )}
                                        <Meta className="size-4 text-brand-300" />
                                        <span className="text-xs font-semibold text-white">
                      {BLOCK_META[block.type].label}
                    </span>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                                        <span className="truncate text-xs text-ink-400">
                      {summarize(block)}
                    </span>
                                    </button>
                                    <div className="flex flex-shrink-0 items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() => move(idx, -1)}
                                            disabled={idx === 0}
                                            className="rounded-md p-1.5 text-ink-400 transition-colors hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                                            aria-label="Move up"
                                        >
                                            <ArrowUp className="size-3.5" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => move(idx, 1)}
                                            disabled={idx === blocks.length - 1}
                                            className="rounded-md p-1.5 text-ink-400 transition-colors hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                                            aria-label="Move down"
                                        >
                                            <ArrowDown className="size-3.5" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => remove(idx)}
                                            className="rounded-md p-1.5 text-ink-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                                            aria-label="Delete block"
                                        >
                                            <Trash2 className="size-3.5" />
                                        </button>
                                    </div>
                                </div>
                                {expanded && (
                                    <div className="border-t border-white/[0.06] p-4">
                                        <BlockFields
                                            block={block}
                                            onChange={(next) => updateAt(idx, next)}
                                        />
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

function summarize(block: ContentBlock): string {
    switch (block.type) {
        case 'hero':
            return block.title || '(empty hero)';
        case 'features':
            return `${block.title} · ${block.items.length} item(s)`;
        case 'stats':
            return `${block.title ?? 'Stats'} · ${block.items.length} stat(s)`;
        case 'faq':
            return `${block.title} · ${block.items.length} Q&A`;
        case 'cta':
            return block.title || '(empty CTA)';
        case 'richText': {
            const txt = block.html.replace(/<[^>]+>/g, '').trim();
            return txt.length > 64 ? `${txt.slice(0, 64)}…` : txt || '(empty rich text)';
        }
    }
}

function BlockFields({
                         block,
                         onChange,
                     }: {
    block: ContentBlock;
    onChange: (next: ContentBlock) => void;
}) {
    switch (block.type) {
        case 'hero':
            return (
                <div className="grid gap-3 sm:grid-cols-2">
                    <Input
                        label="Eyebrow"
                        value={block.eyebrow ?? ''}
                        onChange={(v) => onChange({ ...block, eyebrow: v })}
                    />
                    <Input
                        label="Title *"
                        value={block.title}
                        onChange={(v) => onChange({ ...block, title: v })}
                    />
                    <Textarea
                        className="sm:col-span-2"
                        label="Subtitle"
                        value={block.subtitle ?? ''}
                        onChange={(v) => onChange({ ...block, subtitle: v })}
                    />
                    <Input
                        label="CTA label"
                        value={block.cta?.label ?? ''}
                        onChange={(v) =>
                            onChange({
                                ...block,
                                cta: { label: v, href: block.cta?.href ?? '' },
                            })
                        }
                    />
                    <Input
                        label="CTA href"
                        value={block.cta?.href ?? ''}
                        onChange={(v) =>
                            onChange({
                                ...block,
                                cta: { label: block.cta?.label ?? '', href: v },
                            })
                        }
                    />
                </div>
            );
        case 'features':
            return (
                <div className="space-y-3">
                    <Input
                        label="Section title"
                        value={block.title}
                        onChange={(v) => onChange({ ...block, title: v })}
                    />
                    <ItemList
                        items={block.items}
                        onChange={(items) => onChange({ ...block, items })}
                        blank={{ title: '', description: '' }}
                        renderItem={(it, set) => (
                            <div className="grid gap-2 sm:grid-cols-[1fr_2fr]">
                                <Input
                                    label="Title"
                                    value={it.title}
                                    onChange={(v) => set({ ...it, title: v })}
                                />
                                <Input
                                    label="Description"
                                    value={it.description}
                                    onChange={(v) => set({ ...it, description: v })}
                                />
                            </div>
                        )}
                    />
                </div>
            );
        case 'stats':
            return (
                <div className="space-y-3">
                    <Input
                        label="Section title"
                        value={block.title ?? ''}
                        onChange={(v) => onChange({ ...block, title: v })}
                    />
                    <ItemList
                        items={block.items}
                        onChange={(items) => onChange({ ...block, items })}
                        blank={{ label: '', value: '' }}
                        renderItem={(it, set) => (
                            <div className="grid gap-2 sm:grid-cols-2">
                                <Input
                                    label="Label"
                                    value={it.label}
                                    onChange={(v) => set({ ...it, label: v })}
                                />
                                <Input
                                    label="Value"
                                    value={it.value}
                                    onChange={(v) => set({ ...it, value: v })}
                                />
                            </div>
                        )}
                    />
                </div>
            );
        case 'faq':
            return (
                <div className="space-y-3">
                    <Input
                        label="Section title"
                        value={block.title}
                        onChange={(v) => onChange({ ...block, title: v })}
                    />
                    <ItemList
                        items={block.items}
                        onChange={(items) => onChange({ ...block, items })}
                        blank={{ question: '', answer: '' }}
                        renderItem={(it, set) => (
                            <div className="space-y-2">
                                <Input
                                    label="Question"
                                    value={it.question}
                                    onChange={(v) => set({ ...it, question: v })}
                                />
                                <Textarea
                                    label="Answer"
                                    value={it.answer}
                                    onChange={(v) => set({ ...it, answer: v })}
                                />
                            </div>
                        )}
                    />
                </div>
            );
        case 'cta':
            return (
                <div className="grid gap-3 sm:grid-cols-2">
                    <Input
                        label="Title *"
                        value={block.title}
                        onChange={(v) => onChange({ ...block, title: v })}
                    />
                    <Textarea
                        className="sm:col-span-2"
                        label="Description"
                        value={block.description ?? ''}
                        onChange={(v) => onChange({ ...block, description: v })}
                    />
                    <Input
                        label="CTA label *"
                        value={block.cta.label}
                        onChange={(v) =>
                            onChange({ ...block, cta: { ...block.cta, label: v } })
                        }
                    />
                    <Input
                        label="CTA href *"
                        value={block.cta.href}
                        onChange={(v) =>
                            onChange({ ...block, cta: { ...block.cta, href: v } })
                        }
                    />
                </div>
            );
        case 'richText':
            return (
                <Textarea
                    label="HTML"
                    rows={10}
                    mono
                    value={block.html}
                    onChange={(v) => onChange({ ...block, html: v })}
                />
            );
    }
}


function Input({
                   label,
                   value,
                   onChange,
                   className,
               }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    className?: string;
}) {
    return (
        <label className={`block text-xs ${className ?? ''}`}>
      <span className="mb-1 block font-medium uppercase tracking-wider text-ink-400">
        {label}
      </span>
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="h-9 w-full rounded-lg border border-white/10 bg-ink-950/60 px-3 text-sm text-white transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
        </label>
    );
}

function Textarea({
                      label,
                      value,
                      onChange,
                      rows = 3,
                      className,
                      mono,
                  }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    rows?: number;
    className?: string;
    mono?: boolean;
}) {
    return (
        <label className={`block text-xs ${className ?? ''}`}>
      <span className="mb-1 block font-medium uppercase tracking-wider text-ink-400">
        {label}
      </span>
            <textarea
                rows={rows}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                spellCheck={!mono}
                className={`w-full rounded-lg border border-white/10 bg-ink-950/60 px-3 py-2 text-sm text-white transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20 ${
                    mono ? 'font-mono text-xs leading-relaxed' : ''
                }`}
            />
        </label>
    );
}

function ItemList<T>({
                         items,
                         onChange,
                         blank,
                         renderItem,
                     }: {
    items: T[];
    onChange: (next: T[]) => void;
    blank: T;
    renderItem: (item: T, set: (next: T) => void) => React.ReactNode;
}) {
    const update = (idx: number, next: T) => {
        const copy = items.slice();
        copy[idx] = next;
        onChange(copy);
    };
    const remove = (idx: number) => {
        const copy = items.slice();
        copy.splice(idx, 1);
        onChange(copy);
    };
    const move = (idx: number, dir: -1 | 1) => {
        const target = idx + dir;
        if (target < 0 || target >= items.length) return;
        const copy = items.slice();
        [copy[idx], copy[target]] = [copy[target], copy[idx]];
        onChange(copy);
    };
    const add = () => onChange([...items, blank]);

    return (
        <div className="space-y-2">
            {items.map((it, idx) => (
                <div
                    key={idx}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.015] p-3"
                >
                    <div className="mb-2 flex items-center justify-between text-[10.5px] uppercase tracking-widest text-ink-500">
                        <span>Item {String(idx + 1).padStart(2, '0')}</span>
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() => move(idx, -1)}
                                disabled={idx === 0}
                                className="rounded p-1 text-ink-400 hover:bg-white/5 hover:text-white disabled:opacity-30"
                                aria-label="Move item up"
                            >
                                <ArrowUp className="size-3" />
                            </button>
                            <button
                                type="button"
                                onClick={() => move(idx, 1)}
                                disabled={idx === items.length - 1}
                                className="rounded p-1 text-ink-400 hover:bg-white/5 hover:text-white disabled:opacity-30"
                                aria-label="Move item down"
                            >
                                <ArrowDown className="size-3" />
                            </button>
                            <button
                                type="button"
                                onClick={() => remove(idx)}
                                className="rounded p-1 text-ink-400 hover:bg-red-500/10 hover:text-red-300"
                                aria-label="Delete item"
                            >
                                <Trash2 className="size-3" />
                            </button>
                        </div>
                    </div>
                    {renderItem(it, (next) => update(idx, next))}
                </div>
            ))}
            <button
                type="button"
                onClick={add}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1.5 text-[11px] font-medium text-ink-200 transition-colors hover:border-brand-500/40 hover:bg-brand-500/[0.08]"
            >
                <Plus className="size-3" /> Add item
            </button>
        </div>
    );
}