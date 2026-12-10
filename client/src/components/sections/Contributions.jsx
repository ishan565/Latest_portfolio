import { FaCodeBranch, FaGithub } from 'react-icons/fa';

const contributions = [
  { repo: 'rea-games', number: 126, title: 'Fixing the first tap in Mines', detail: 'A player could start in Flag mode and never reveal a tile. I fixed the first tap and added regression tests for both a fresh board and a reset.' },
  { repo: 'unslop-anything', number: 308, title: 'Catching missing alt text in Angular', detail: 'I extended the accessibility checker to recognize PrimeNG images. Tests cover missing descriptions, decorative images and Angular bindings.' },
];

export default function Contributions() {
  return (
    <section id="contributions" className="section-padding contributions">
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-3 items-center mb-4 text-graphite font-mono text-sm"><FaGithub/> GitHub activity</div>
        <h2 className="font-display font-semibold text-4xl md:text-6xl tracking-tight mb-8">Open source contributions</h2>
        {contributions.map(({repo, number, title, detail}) => (
          <a key={repo} href={'https://github.com/erkamyaman/' + repo + '/pull/' + number} className="glass rounded-2xl mb-3 px-5 sm:px-7 group grid md:grid-cols-[1fr_2fr_auto] items-start gap-3 md:gap-8 border-t border-rule py-7">
            <span className="text-sm text-graphite font-mono">{repo} #{number}</span>
            <div><h3 className="font-display text-xl font-semibold group-hover:text-graphite">{title}</h3><p className="text-graphite mt-2 leading-relaxed">{detail}</p></div>
            <span className="flex items-center gap-2 text-sm text-graphite"><FaCodeBranch/> Merged Nov 28, 2026</span>
          </a>
        ))}
      </div>
    </section>
  );
}
