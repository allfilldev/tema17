'use client';

import { useState } from 'react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p role="status" className="border-b border-ink py-3 text-sm">
        Terima kasih. Email <strong className="font-semibold">{email}</strong> sudah terdaftar di contoh ini. Di toko asli, kabar dikirim lewat email.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email.includes('@')) setDone(true);
      }}
      className="flex gap-2"
    >
      <label htmlFor="kirana-email" className="sr-only">Email</label>
      <input
        id="kirana-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Alamat email"
        className="h-[50px] min-w-0 flex-1 border-0 border-b border-ink bg-transparent text-sm outline-none placeholder:text-faint"
      />
      <button type="submit" className="btn bg-ink text-white hover:bg-ink/85">Daftar</button>
    </form>
  );
}
