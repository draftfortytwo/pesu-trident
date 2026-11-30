'use client';

import { useState } from 'react';

/** A person's photo over their initials; if the photo can't load, the initials show instead. */
export default function PersonPhoto({ src, initials }: { src: string; initials: string }) {
  const [ok, setOk] = useState(true);
  return (
    <>
      <span>{initials}</span>
      {ok && <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setOk(false)} />}
    </>
  );
}
