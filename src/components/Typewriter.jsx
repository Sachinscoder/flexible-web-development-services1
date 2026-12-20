import { useEffect, useState } from 'react';

export default function Typewriter({ lines }) {
  const [text, setText] = useState('');
  useEffect(() => {
    let i = 0, j = 0, del = false, id;
    const tick = () => {
      const full = lines[i];
      j += del ? -1 : 1;
      setText(full.slice(0, j));
      let wait = del ? 28 : 55;
      if (!del && j === full.length) { del = true; wait = 1800; }
      else if (del && j === 0) { del = false; i = (i + 1) % lines.length; wait = 350; }
      id = setTimeout(tick, wait);
    };
    id = setTimeout(tick, 500);
    return () => clearTimeout(id);
  }, [lines]);
  return <div className="type" aria-label={lines[0]}><span aria-hidden="true">{text}</span><b className="caret" /></div>;
}
