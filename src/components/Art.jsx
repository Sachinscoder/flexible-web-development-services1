const B = '#2f6bff', V = '#7657e8', O = '#ff8a3d', G = '#3ddc97', LG = '#c7d2ee', PG = '#eef2fc', HI = '#8fa5e0';
const Grad = ({ id, a = B, b = V }) => <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>;
const Bar = p => <rect rx="3.5" height="7" {...p} />;
const Win = ({ dark, children }) => (
  <g>
    <rect x="24" y="14" width="352" height="204" rx="12" fill={dark ? '#101f4d' : '#fff'} />
    <path d="M24 26a12 12 0 0112-12h328a12 12 0 0112 12v10H24z" fill={dark ? '#1b2d66' : PG} />
    {[0, 1, 2].map(n => <circle key={n} cx={40 + n * 13} cy="25" r="3.5" fill={['#ff6b6b', '#ffc14d', G][n]} />)}
    {children}
  </g>
);
const col = n => [B, V, O, G][n % 4];

const art = {
  site: () => (<><defs><Grad id="gs" /></defs><Win>
    <circle cx="46" cy="52" r="7" fill={B} /><Bar x="60" y="49" width="40" fill={LG} />
    {[0, 1, 2].map(n => <Bar key={n} x={236 + n * 34} y="49" width="26" fill={LG} />)}
    <rect x="36" y="66" width="328" height="84" rx="10" fill="url(#gs)" />
    <Bar x="52" y="82" width="130" height="9" fill="#fff" /><Bar x="52" y="98" width="92" height="9" fill="#ffffffaa" />
    <rect className="pulse" x="52" y="118" width="58" height="17" rx="8.5" fill={O} />
    <circle cx="300" cy="108" r="30" fill="#ffffff22" /><rect x="270" y="90" width="60" height="38" rx="6" fill="#fff" />
    <rect x="278" y="98" width="30" height="6" rx="3" fill={B} /><rect x="278" y="110" width="44" height="12" rx="3" fill={PG} />
    {[0, 1, 2].map(n => <g key={n}><rect x={36 + n * 112} y="160" width="104" height="48" rx="8" fill="#f3f6fd" /><circle cx={54 + n * 112} cy="178" r="8" fill={[B, V, O][n]} /><Bar x={68 + n * 112} y="174" width="50" fill={LG} /><Bar x={48 + n * 112} y="192" width="76" fill="#dbe3f6" /></g>)}
  </Win></>),
  land: () => (<><defs><Grad id="gl" a={V} b={B} /></defs><Win>
    <circle cx="46" cy="52" r="7" fill={V} /><Bar x="60" y="49" width="40" fill={LG} /><rect x="326" y="44" width="38" height="16" rx="8" fill={B} />
    <Bar x="44" y="82" width="160" height="11" fill="#17213d" /><Bar x="44" y="100" width="130" height="11" fill="#17213d" /><Bar x="44" y="118" width="90" height="11" fill={B} />
    <Bar x="44" y="142" width="150" fill={LG} /><Bar x="44" y="155" width="120" fill={LG} />
    <rect className="pulse" x="44" y="174" width="70" height="22" rx="11" fill="url(#gl)" /><rect x="122" y="174" width="70" height="22" rx="11" fill="none" stroke={B} strokeWidth="2" />
    <rect x="226" y="68" width="138" height="136" rx="12" fill="#fff" stroke="#dbe3f6" strokeWidth="2" />
    {[0, 1, 2].map(n => <rect key={n} x="238" y={82 + n * 28} width="114" height="20" rx="6" fill={PG} />)}
    <rect x="238" y="170" width="114" height="22" rx="11" fill={O} />
    <circle className="fl2" cx="364" cy="68" r="11" fill={G} /><path d="M358 68l4 4 8-8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
  </Win></>),
  crm: () => (<><defs><Grad id="gc" a="#6ea0ff" b="#b18cff" /></defs><Win dark>
    <rect x="24" y="36" width="56" height="182" fill="#0b1a44" />
    {[0, 1, 2, 3, 4].map(n => <circle key={n} cx="52" cy={58 + n * 30} r="8" fill={n === 0 ? B : '#2a3d7a'} />)}
    {[0, 1, 2].map(n => <g key={n}><rect x={92 + n * 93} y="46" width="85" height="42" rx="8" fill="#1b2d66" /><circle cx={108 + n * 93} cy="62" r="7" fill={[B, V, O][n]} /><Bar x={122 + n * 93} y="58" width="40" fill={HI} /><Bar x={102 + n * 93} y="74" width="56" height="9" fill="#fff" /></g>)}
    <rect x="92" y="98" width="182" height="112" rx="8" fill="#1b2d66" />
    {[0, 1, 2, 3, 4, 5].map(n => <rect key={n} className="bar5" style={{ animationDelay: `${n * 0.25}s` }} x={106 + n * 28} y={198 - (30 + n * 9)} width="16" height={30 + n * 9} rx="4" fill="#2a3d7a" />)}
    <path className="draw" pathLength="600" d="M104 178L134 150L164 162L194 132L224 142L262 112" stroke="url(#gc)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="282" y="98" width="86" height="112" rx="8" fill="#1b2d66" />
    {[0, 1, 2, 3].map(n => <g key={n}><circle cx="298" cy={118 + n * 25} r="7" fill={col(n)} /><Bar x="310" y={113 + n * 25} width="46" fill={HI} /><Bar x="310" y={123 + n * 25} width="30" height="5" fill="#52669f" /></g>)}
  </Win></>),
  pipe: () => (<Win dark>
    {[0, 1, 2, 3].map(n => <g key={n}><rect x={34 + n * 86} y="46" width="78" height="164" rx="8" fill="#1b2d66" /><rect x={42 + n * 86} y="54" width="38" height="8" rx="4" fill={col(n)} />
      {Array.from({ length: [3, 3, 2, 1][n] }).map((_, k) => <g key={k}><rect x={40 + n * 86} y={72 + k * 42} width="66" height="34" rx="6" fill="#2a3d7a" /><Bar x={48 + n * 86} y={80 + k * 42} width="38" fill={HI} /><Bar x={48 + n * 86} y={92 + k * 42} width="26" height="6" fill="#52669f" /><circle cx={96 + n * 86} cy={98 + k * 42} r="5" fill={col(n + k + 1)} /></g>)}</g>)}
    <g className="drag"><rect x="126" y="72" width="66" height="34" rx="6" fill="#fff" /><Bar x="134" y="80" width="38" fill={B} /><Bar x="134" y="92" width="26" height="6" fill={LG} /><circle cx="182" cy="98" r="5" fill={O} /></g>
  </Win>),
  app: () => (<><defs><Grad id="ga" a="#22d3ee" b={B} /></defs>
    <circle cx="200" cy="115" r="96" fill="#ffffff14" /><circle cx="200" cy="115" r="70" fill="#ffffff10" />
    <rect x="148" y="8" width="104" height="214" rx="20" fill="#0b1a44" stroke="#8fb0ff" strokeWidth="2" />
    <rect x="155" y="16" width="90" height="198" rx="14" fill="#fff" />
    <path d="M155 30a14 14 0 0114-14h62a14 14 0 0114 14v22H155z" fill="url(#ga)" /><Bar x="167" y="28" width="44" height="8" fill="#fff" /><Bar x="167" y="40" width="28" height="6" fill="#ffffffaa" />
    {Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={170 + (i % 5) * 15} cy={72 + Math.floor(i / 5) * 15} r="4" fill={i === 8 ? O : '#dbe3f6'} />)}
    {[0, 1, 2].map(n => <rect key={n} x="165" y={140 + n * 17} width="70" height="13" rx="6.5" fill={n === 1 ? B : PG} />)}
    <rect className="pulse" x="165" y="192" width="70" height="15" rx="7.5" fill={G} />
    <g className="fl2"><rect x="38" y="52" width="92" height="46" rx="10" fill="#fff" /><circle cx="58" cy="75" r="10" fill={G} /><path d="M53 75l4 4 8-8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" /><Bar x="76" y="68" width="44" fill={LG} /><Bar x="76" y="80" width="30" height="5" fill="#dbe3f6" /></g>
    <g className="fl2" style={{ animationDelay: '-2s' }}><rect x="270" y="126" width="92" height="46" rx="10" fill="#fff" /><rect x="282" y="140" width="20" height="20" rx="5" fill={V} /><Bar x="310" y="144" width="40" fill={LG} /><Bar x="310" y="156" width="28" height="5" fill="#dbe3f6" /></g>
  </>),
  ai: () => (<><defs><Grad id="gai" a={V} b={B} /></defs><Win dark>
    <rect x="40" y="48" width="130" height="28" rx="14" fill="#2a3d7a" /><Bar x="54" y="58" width="80" fill={HI} />
    <circle cx="190" cy="118" r="11" fill={V} /><path className="tw" d="M190 110l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff" />
    <rect x="124" y="92" width="190" height="50" rx="16" fill="url(#gai)" /><Bar x="140" y="104" width="130" fill="#fff" /><Bar x="140" y="118" width="96" fill="#ffffffaa" />
    <rect x="40" y="150" width="110" height="26" rx="13" fill="#2a3d7a" /><Bar x="54" y="159" width="64" fill={HI} />
    {[0, 1, 2].map(n => <circle key={n} className="tdot" style={{ animationDelay: `${n * 0.2}s` }} cx={176 + n * 12} cy="190" r="3.5" fill="#6ea0ff" />)}
    <rect x="322" y="48" width="44" height="154" rx="10" fill="#1b2d66" />{[0, 1, 2, 3].map(n => <rect key={n} x="330" y={58 + n * 34} width="28" height="24" rx="6" fill={n === 1 ? B : '#2a3d7a'} />)}
    <path className="tw" d="M300 62l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffd166" />
  </Win></>),
};
export const AppArt = ({ kind }) => <svg viewBox="0 0 400 232" role="presentation" focusable="false">{(art[kind] || art.site)()}</svg>;

const chip = {
  'website-development': ['#2f6bff', '#7657e8', <><rect x="16" y="22" width="68" height="56" rx="7" fill="#fff" /><path d="M16 29a7 7 0 017-7h54a7 7 0 017 7v6H16z" fill="#dbe3f6" /><rect x="23" y="42" width="54" height="17" rx="4" fill="#2f6bff" /><rect x="23" y="64" width="24" height="9" rx="3" fill="#c7d2ee" /><rect x="53" y="64" width="24" height="9" rx="3" fill="#c7d2ee" /><circle cx="23" cy="28" r="2" fill="#ff6b6b" /><circle cx="30" cy="28" r="2" fill="#ffc14d" /></>],
  'web-design': ['#ff8a3d', '#ff4f8b', <><rect x="18" y="22" width="46" height="56" rx="6" fill="#fff" />{['#ff8a3d', '#2f6bff', '#7657e8'].map((c, n) => <circle key={c} cx={28 + n * 13} cy="62" r="5" fill={c} />)}<rect x="25" y="30" width="32" height="20" rx="4" fill="#eef2fc" /><polygon points="58,72 76,34 86,40 68,78" fill="#ffd166" /><polygon points="58,72 68,78 54,82" fill="#17213d" /></>],
  'ai-services': ['#7657e8', '#b18cff', <><path d="M38 20v10M50 20v10M62 20v10M38 70v10M50 70v10M62 70v10M20 38h10M20 50h10M20 62h10M70 38h10M70 50h10M70 62h10" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" /><rect x="30" y="30" width="40" height="40" rx="9" fill="#fff" /><rect x="40" y="40" width="20" height="20" rx="5" fill="#7657e8" /><path d="M78 18l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffd166" /></>],
  'crm-development': ['#14b8a6', '#2f6bff', <><circle cx="34" cy="38" r="9" fill="#fff" /><path d="M18 68a16 16 0 0132 0z" fill="#fff" /><circle cx="52" cy="46" r="6" fill="#ffffffaa" /><rect x="60" y="58" width="9" height="20" rx="2.5" fill="#ffd166" /><rect x="72" y="44" width="9" height="34" rx="2.5" fill="#fff" /><path d="M56 30l12-6 12 4" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" /></>],
  'application-development': ['#2f6bff', '#22d3ee', <><rect x="32" y="16" width="36" height="68" rx="8" fill="#fff" /><rect x="37" y="24" width="26" height="48" rx="4" fill="#dbe3f6" />{[0, 1, 2, 3].map(n => <rect key={n} x={40 + (n % 2) * 12} y={28 + Math.floor(n / 2) * 12} width="9" height="9" rx="2.5" fill={['#2f6bff', '#ff8a3d', '#7657e8', '#3ddc97'][n]} />)}<rect x="40" y="56" width="20" height="8" rx="4" fill="#2f6bff" /><rect x="60" y="48" width="28" height="24" rx="6" fill="#101f4d" /><rect x="65" y="54" width="14" height="4" rx="2" fill="#8fb0ff" /><rect x="65" y="62" width="18" height="4" rx="2" fill="#ffffff66" /></>],
  'custom-software': ['#f59e0b', '#ef4444', <><polyline points="38,30 18,50 38,70" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /><polyline points="62,30 82,50 62,70" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /><line x1="56" y1="26" x2="44" y2="74" stroke="#17213d" strokeWidth="6" strokeLinecap="round" /></>],
  'mobile-app-development': ['#22c55e', '#2f6bff', <><rect x="32" y="16" width="36" height="68" rx="8" fill="#fff" /><rect x="37" y="24" width="26" height="44" rx="4" fill="#dbe3f6" /><circle cx="50" cy="76" r="3" fill="#2f6bff" /><path d="M42 44l6 6 10-12" stroke="#2f6bff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>],
  'ecommerce-website': ['#f43f5e', '#ff8a3d', <><path d="M16 26h12l8 34h34l7-24H32" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx="42" cy="72" r="6" fill="#fff" /><circle cx="66" cy="72" r="6" fill="#fff" /></>],
  'seo-services': ['#0ea5e9', '#22c55e', <><circle cx="44" cy="44" r="20" stroke="#fff" strokeWidth="7" fill="none" /><path d="M59 59l20 20" stroke="#fff" strokeWidth="8" strokeLinecap="round" /><path d="M34 52l8-8 6 5 9-12" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>],
  'erp-development': ['#6366f1', '#14b8a6', <>{[[20, 20], [54, 20], [20, 54], [54, 54]].map(([x, y], n) => <rect key={n} x={x} y={y} width="26" height="26" rx="6" fill={n === 3 ? '#ffd166' : '#fff'} />)}<circle cx="50" cy="50" r="7" fill="#101f4d" /></>],
  'ai-tools': ['#a855f7', '#ec4899', <><rect x="24" y="34" width="52" height="40" rx="12" fill="#fff" /><circle cx="40" cy="54" r="6" fill="#a855f7" /><circle cx="60" cy="54" r="6" fill="#a855f7" /><path d="M50 34V22" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><circle cx="50" cy="19" r="5" fill="#ffd166" /><rect x="40" y="64" width="20" height="4" rx="2" fill="#a855f7" /></>],
  'whatsapp': ['#25d366', '#128c4a', <><path d="M50 18a32 32 0 00-27 49l-4 15 16-4A32 32 0 1050 18z" fill="#fff" /><path d="M39 36c-2 4 0 10 7 17s13 9 17 7c2-1 3-3 2-5l-5-3-3 2c-3-1-8-6-9-9l2-3-2-6c-2-1-5 0-7 0z" fill="#25d366" /></>],
};
export const ChipArt = ({ slug }) => {
  const [a, b, body] = chip[slug];
  return <svg viewBox="0 0 100 100" role="presentation" focusable="false"><defs><Grad id={`c-${slug}`} a={a} b={b} /></defs><rect width="100" height="100" fill={`url(#c-${slug})`} />{body}</svg>;
};
