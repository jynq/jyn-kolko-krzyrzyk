import React from 'react';

const JynLogo: React.FC = () => (
  <a
    href="https://jyn.com.pl"
    aria-label="<JYN/> – strona autora"
    className="inline-block rounded-md px-2 py-1 font-mono text-lg font-bold text-white transition-opacity hover:opacity-80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-400"
  >
    <span className="text-cyan-300">&lt;</span>JYN<span className="text-rose-300">/&gt;</span>
  </a>
);

export default JynLogo;
