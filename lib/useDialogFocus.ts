'use client';

import { useEffect, useRef, type RefObject } from 'react';

/** Keep keyboard navigation inside an open overlay and restore its trigger. */
export function useDialogFocus(open: boolean, ref: RefObject<HTMLElement>, onClose: () => void) {
    const closeRef = useRef(onClose);
    closeRef.current = onClose;
    useEffect(() => {
        if (!open) return;
        const previousFocus = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const focusable = () => Array.from(ref.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex="0"]') || []).filter(el => el.getClientRects().length > 0);
        const timer = requestAnimationFrame(() => focusable()[0]?.focus());
        const keydown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') { event.preventDefault(); closeRef.current(); }
            if (event.key !== 'Tab') return;
            const items = focusable();
            const first = items[0];
            const last = items[items.length - 1];
            if (!first) { event.preventDefault(); return; }
            if (event.shiftKey && (document.activeElement === first || !ref.current?.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && (document.activeElement === last || !ref.current?.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
        };
        document.addEventListener('keydown', keydown);
        return () => {
            cancelAnimationFrame(timer);
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', keydown);
            previousFocus?.focus();
        };
    }, [open, ref]);
}
