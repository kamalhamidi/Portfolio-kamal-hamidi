import { Fragment } from 'react';

function inline(text: string) {
    return text.split(/(\*\*.+?\*\*)/g).map((part, i) =>
        /^\*\*.+\*\*$/.test(part)
            ? <strong key={i} className="font-medium text-text-primary">{part.slice(2, -2)}</strong>
            : <Fragment key={i}>{part}</Fragment>
    );
}

const HEADING = /^#{1,6}\s+/;
const BULLET = /^[-*•]\s+/;

/** Renders the small Markdown subset used in the admin: **bold**, # headings and - lists. */
export default function RichText({ text }: { text: string }) {
    const blocks: { type: 'heading' | 'list' | 'text'; lines: string[] }[] = [];
    let previous = '';
    for (const raw of text.split(/\r?\n/)) {
        const line = raw.trim();
        const type = HEADING.test(line) ? 'heading' : BULLET.test(line) ? 'list' : 'text';
        const last = blocks[blocks.length - 1];
        if (line) {
            const content = line.replace(type === 'heading' ? HEADING : type === 'list' ? BULLET : '', '');
            if (previous && last?.type === type && type !== 'heading') last.lines.push(content);
            else blocks.push({ type, lines: [content] });
        }
        previous = line;
    }

    return (
        <div className="space-y-6 text-base leading-8 text-text-secondary">
            {blocks.map((block, i) => {
                if (block.type === 'heading') {
                    return <h2 key={i} className="pt-4 font-display text-3xl font-medium text-text-primary">{inline(block.lines[0])}</h2>;
                }
                if (block.type === 'list') {
                    return (
                        <ul key={i} className="list-disc space-y-2 pl-5 marker:text-accent">
                            {block.lines.map((line, j) => <li key={j}>{inline(line)}</li>)}
                        </ul>
                    );
                }
                return <p key={i} className="whitespace-pre-line">{inline(block.lines.join('\n'))}</p>;
            })}
        </div>
    );
}
