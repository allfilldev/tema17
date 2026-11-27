import { faqs } from '@/content/site';

export function Faq() {
  return (
    <div>
      {faqs.map((f) => (
        <details key={f.q} className="group border-b border-line py-4.5">
          <summary className="flex cursor-pointer justify-between gap-4 text-[15px] font-medium">
            {f.q}
            <span aria-hidden="true" className="text-muted transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-2.5 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
