import { useId } from 'react';
import './ProjectVisual.css';

function ZingBite({ id }) {
  return <svg viewBox="0 0 640 360" fill="none" aria-hidden="true">
    <defs>
      <pattern id={`${id}-map`} width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
        <path d="M0 10H80M20 0V80" stroke="#f2f6e9" strokeWidth="12" />
      </pattern>
      <filter id={`${id}-shadow`} x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#38432b" floodOpacity=".16" /></filter>
    </defs>
    <rect width="640" height="360" fill="#dce8bc" />
    <rect width="640" height="360" fill={`url(#${id}-map)`} opacity=".6" />
    <circle cx="587" cy="-7" r="170" fill="#b9d48c" opacity=".6" />
    <path d="M461 64C536 74 557 113 502 144S383 181 407 236S504 290 607 283" stroke="#859d5f" strokeWidth="3" strokeDasharray="8 9" strokeLinecap="round" />
    <circle cx="461" cy="64" r="8" fill="#34472b" stroke="#f4f5eb" strokeWidth="4" />
    <g transform="translate(513 105)">
      <path d="M0-25C-20-25-27-9-23 4C-20 15 0 31 0 31S20 15 23 4C27-9 20-25 0-25Z" fill="#617a42" />
      <circle cy="-3" r="8" fill="#e3edcd" />
    </g>
    <g transform="rotate(-5 224 176)">
      <g className="visual-main" filter={`url(#${id}-shadow)`}>
        <rect x="73" y="33" width="312" height="286" rx="18" fill="#fcfcf5" />
        <path d="M95 70H360" stroke="#e6e8dd" />
        <text x="95" y="59" fill="#1c3020" fontSize="18" fontWeight="800" letterSpacing="-.8">zingbite<tspan fill="#6f8d36">.</tspan></text>
        <rect x="310" y="44" width="48" height="17" rx="8" fill="#e7edd8" />
        <path d="M324 49H342M324 55H337" stroke="#627343" strokeWidth="1.5" strokeLinecap="round" />
        <text x="96" y="110" fill="#263422" fontSize="27" fontWeight="700" letterSpacing="-1.2">Good food.</text>
        <text x="96" y="140" fill="#263422" fontSize="27" fontWeight="700" letterSpacing="-1.2">Great company.</text>
        <rect x="95" y="161" width="128" height="133" rx="12" fill="#f0dec5" />
        <rect x="235" y="161" width="128" height="133" rx="12" fill="#e3e8d1" />
        <ellipse cx="159" cy="250" rx="45" ry="9" fill="#bfa185" opacity=".3" />
        <path d="M119 218C119 183 199 183 199 218Z" fill="#e6aa4b" />
        <path d="M126 205L131 203M145 197L149 199M167 198L172 196M183 206L187 204" stroke="#fff0b6" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M117 222Q124 216 132 223T149 223T166 223T183 223T201 222" stroke="#799c3e" strokeWidth="7" strokeLinecap="round" />
        <path d="M122 228H196" stroke="#aa5e30" strokeWidth="9" strokeLinecap="round" />
        <path d="M123 235L146 241L170 235L188 241L196 235" fill="#f5ca61" />
        <path d="M120 239C120 256 198 256 198 239Z" fill="#d9973e" />
        <circle cx="299" cy="219" r="42" fill="#fcfcf4" />
        <circle cx="299" cy="219" r="34" fill="#7c9f50" />
        <path d="M276 206Q290 190 298 210Q287 224 276 206ZM308 204Q332 209 317 224Q299 223 308 204ZM283 224Q301 220 297 242Q280 243 283 224Z" fill="#b7cf74" />
        <circle cx="296" cy="203" r="5" fill="#e88655" /><circle cx="312" cy="234" r="6" fill="#e88655" /><circle cx="276" cy="222" r="4" fill="#e88655" />
        <path d="M294 215L302 220L295 228L288 222Z" fill="#f6e5aa" />
        <text x="107" y="280" fill="#63452d" fontSize="13" fontWeight="600">Freshly made</text>
        <text x="247" y="280" fill="#495e34" fontSize="13" fontWeight="600">Made to share</text>
      </g>
    </g>
    <g transform="rotate(7 460 258)">
      <g className="visual-float" filter={`url(#${id}-shadow)`}>
        <rect x="353" y="192" width="235" height="132" rx="16" fill="#203228" />
        <text x="374" y="221" fill="#eaf3d9" fontSize="16" fontWeight="600">Your table, together.</text>
        <circle cx="389" cy="254" r="15" fill="#c5df91" /><circle cx="413" cy="254" r="15" fill="#ecb6a0" stroke="#203228" strokeWidth="3" /><circle cx="437" cy="254" r="15" fill="#b3a1dd" stroke="#203228" strokeWidth="3" />
        <path d="M386 249H392M410 249H416M434 249H440" stroke="#34412c" strokeWidth="2" strokeLinecap="round" />
        <text x="463" y="259" fill="#eaf3d9" fontSize="13">Group order</text>
        <rect x="374" y="283" width="192" height="22" rx="11" fill="#d0e89f" />
        <text x="470" y="298" textAnchor="middle" fill="#263422" fontSize="12" fontWeight="700">A little more connected.</text>
      </g>
    </g>
  </svg>;
}

function Campus({ id }) {
  return <svg viewBox="0 0 640 360" fill="none" aria-hidden="true">
    <defs>
      <pattern id={`${id}-grid`} width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" stroke="#776489" strokeOpacity=".2" /></pattern>
      <filter id={`${id}-shadow`} x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="0" dy="17" stdDeviation="15" floodColor="#100d18" floodOpacity=".3" /></filter>
    </defs>
    <rect width="640" height="360" fill="#353045" />
    <rect width="640" height="360" fill={`url(#${id}-grid)`} />
    <circle cx="557" cy="14" r="164" fill="#7b6398" opacity=".15" /><circle cx="69" cy="360" r="149" fill="#7b6398" opacity=".13" />
    <g transform="rotate(-4 281 168)">
      <g className="visual-main" filter={`url(#${id}-shadow)`}>
        <rect x="43" y="34" width="488" height="271" rx="14" fill="#191820" stroke="#605471" />
        <path d="M43 82H531M101 82V305" stroke="#36313f" />
        <rect x="62" y="51" width="23" height="17" rx="3" fill="#b6a2ed" />
        <path d="M68 56V63M79 56V63M68 60H79" stroke="#272032" strokeWidth="1.5" />
        <text x="98" y="65" fill="#efebf7" fontSize="17" fontWeight="600" letterSpacing="-.5">Campus Bridge</text>
        <circle cx="501" cy="59" r="11" fill="#41404b" /><path d="M497 59H505M501 55V63" stroke="#c0b3da" strokeWidth="1.5" />
        <rect x="58" y="101" width="27" height="28" rx="6" fill="#b6a2ed" />
        <path d="M66 110H70V114H66ZM74 110H78V114H74ZM66 118H70V122H66ZM74 118H78V122H74Z" fill="#332a46" />
        <path d="M64 151H79V165H64ZM64 186L72 182L80 186L72 190ZM64 186V193M80 186V193M65 220H79M65 225H75M65 230H77" stroke="#8c819e" strokeWidth="1.8" strokeLinejoin="round" />
        <text x="123" y="117" fill="#a89bbd" fontSize="11" letterSpacing="1.5">YOUR LEARNING SPACE</text>
        <text x="122" y="149" fill="#f5f0fb" fontSize="25" fontWeight="600" letterSpacing="-.9">Learn. Build. Together.</text>
        <rect x="123" y="169" width="168" height="105" rx="10" fill="#a795cf" />
        <rect x="307" y="169" width="199" height="105" rx="10" fill="#302a3b" />
        <path d="M140 189Q150 183 160 189V210Q150 204 140 210ZM160 189Q170 183 180 189V210Q170 204 160 210Z" stroke="#382b50" strokeWidth="1.8" strokeLinejoin="round" />
        <text x="140" y="239" fill="#2a2139" fontSize="16" fontWeight="600">Coursework</text>
        <text x="140" y="258" fill="#473b5a" fontSize="11">Everything in one place.</text>
        <path d="M325 189L318 196L325 203M338 189L345 196L338 203M334 186L329 206" stroke="#b6a2ed" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </g>
    <g transform="rotate(5 468 250)">
      <g className="visual-float" filter={`url(#${id}-shadow)`}>
        <rect x="335" y="177" width="265" height="154" rx="13" fill="#ded5f0" />
        <path d="M335 211H600" stroke="#c9bddf" />
        <circle cx="353" cy="195" r="3" fill="#9d87bb" /><circle cx="365" cy="195" r="3" fill="#9d87bb" /><circle cx="377" cy="195" r="3" fill="#9d87bb" />
        <text x="457" y="199" textAnchor="middle" fill="#66547e" fontSize="11">Live Code Room</text>
        <text x="353" y="236" fill="#77658f" fontSize="13" fontFamily="monospace">const <tspan fill="#312342">nextChapter</tspan> = {'{'}</text>
        <text x="368" y="257" fill="#634f80" fontSize="13" fontFamily="monospace">learn: <tspan fill="#536d42">true</tspan>,</text>
        <text x="368" y="278" fill="#634f80" fontSize="13" fontFamily="monospace">build: <tspan fill="#536d42">together</tspan></text>
        <text x="353" y="299" fill="#77658f" fontSize="13" fontFamily="monospace">{'}'};</text>
        <rect x="480" y="284" width="101" height="26" rx="13" fill="#b4a0d6" />
        <path d="M494 291L496 296L501 298L496 300L494 305L492 300L487 298L492 296Z" fill="#48355f" />
        <text x="508" y="301" fill="#423154" fontSize="11" fontWeight="600">AI hinting</text>
      </g>
    </g>
  </svg>;
}

function Research({ id }) {
  return <svg viewBox="0 0 640 360" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id={`${id}-glow`}><stop stopColor="#578f66" stopOpacity=".34"/><stop offset="1" stopColor="#092a29" stopOpacity="0"/></radialGradient>
      <pattern id={`${id}-dots`} width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#8fae9c" opacity=".25" /></pattern>
      <linearGradient id={`${id}-line`}><stop stopColor="#466b62"/><stop offset="1" stopColor="#c6df9c"/></linearGradient>
    </defs>
    <rect width="640" height="360" fill="#132f2d" />
    <rect width="640" height="360" fill={`url(#${id}-dots)`} />
    <ellipse cx="379" cy="193" rx="260" ry="210" fill={`url(#${id}-glow)`} />
    <text x="37" y="42" fill="#bdcdc3" fontSize="11" letterSpacing="2.5">MULTIMODAL INTELLIGENCE</text>
    <path d="M204 110H247Q275 110 294 143L323 183M204 191H323M204 272H246Q277 272 296 236L323 201" stroke={`url(#${id}-line)`} strokeWidth="2" />
    <path d="M355 192H422" stroke="#adc890" strokeWidth="2" strokeDasharray="5 6" />
    <circle cx="339" cy="192" r="77" stroke="#537568" strokeOpacity=".35" />
    <circle cx="339" cy="192" r="53" stroke="#537568" strokeOpacity=".6" />
    <circle cx="339" cy="192" r="29" fill="#284d40" stroke="#afc995" strokeWidth="1.3" />
    <path d="M325 187L338 179L351 187L338 195ZM325 195L338 203L351 195M325 203L338 211L351 203" stroke="#d0e5b1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 -3)" />
    <circle cx="286" cy="192" r="3" fill="#bad59a" /><circle cx="339" cy="115" r="3" fill="#bad59a" /><circle cx="369" cy="236" r="3" fill="#bad59a" />
    <g className="visual-main">
      <rect x="37" y="79" width="167" height="63" rx="12" fill="#1c3c36" stroke="#446356" />
      <rect x="51" y="94" width="34" height="34" rx="8" fill="#335248" />
      <path d="M59 104H77M63 109H73M59 114H74M63 119H77" stroke="#c9ddac" strokeWidth="1.6" strokeLinecap="round" />
      <text x="98" y="105" fill="#e0ebd6" fontSize="15" fontWeight="600">Text</text><text x="98" y="124" fill="#a0b7ab" fontSize="12">DeBERTa</text>
      <rect x="37" y="160" width="167" height="63" rx="12" fill="#1c3c36" stroke="#446356" />
      <rect x="51" y="175" width="34" height="34" rx="8" fill="#335248" />
      <rect x="59" y="183" width="18" height="17" rx="2" stroke="#c9ddac" strokeWidth="1.5" /><circle cx="64" cy="188" r="2" fill="#c9ddac" /><path d="M60 199L68 191L75 199" stroke="#c9ddac" strokeWidth="1.5" />
      <text x="98" y="186" fill="#e0ebd6" fontSize="15" fontWeight="600">Images</text><text x="98" y="205" fill="#a0b7ab" fontSize="12">VGG16</text>
      <rect x="37" y="241" width="167" height="63" rx="12" fill="#1c3c36" stroke="#446356" />
      <rect x="51" y="256" width="34" height="34" rx="8" fill="#335248" />
      <rect x="59" y="266" width="12" height="14" rx="2" stroke="#c9ddac" strokeWidth="1.5" /><path d="M71 270L78 266V280L71 276Z" stroke="#c9ddac" strokeWidth="1.5" strokeLinejoin="round" />
      <text x="98" y="267" fill="#e0ebd6" fontSize="15" fontWeight="600">Video</text><text x="98" y="286" fill="#a0b7ab" fontSize="12">Visual features</text>
    </g>
    <g className="visual-float">
      <rect x="424" y="134" width="176" height="118" rx="16" fill="#cadcb1" />
      <path d="M443 159H466M443 165H458" stroke="#527046" strokeWidth="2" strokeLinecap="round" />
      <text x="443" y="194" fill="#28442f" fontSize="22" fontWeight="600" letterSpacing="-.8">Late fusion</text>
      <path d="M443 207H581" stroke="#b0c49a" />
      <text x="443" y="232" fill="#47643e" fontSize="13">SVM classification</text>
    </g>
    <text x="332" y="327" textAnchor="middle" fill="#9ab8a7" fontSize="11" letterSpacing="1.4">THREE SIGNALS. ONE PERSPECTIVE.</text>
  </svg>;
}

export default function ProjectVisual({ kind }) {
  const id = useId().replaceAll(':', '');
  return <div className={`project-art project-art--${kind}`} aria-hidden="true">
    {kind === 'zingbite' ? <ZingBite id={id} /> : kind === 'campus' ? <Campus id={id} /> : <Research id={id} />}
  </div>;
}
