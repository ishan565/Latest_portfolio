import { FaCodeBranch, FaGithub } from 'react-icons/fa';

const contributions = [
  {
    repo: 'sricharanreddycheruku/ml-failure-lab', number: 117,
    title: 'Reporting out-of-range CSV timestamps',
    detail: 'The split checker now reports the filename and row when a timestamp offset would move the date outside the supported UTC range.',
  },
  {
    repo: 'oscarbol09/jvm-mcp', number: 543, mergedAt: '2026-12-15T00:24:45Z',
    title: 'Matching Unicode consistently in Spring bean filters',
    detail: 'The glob matcher now handles Greek theta variants the same way as Java’s Unicode-aware regex engine.',
  },
  {
    repo: 'TheAlgorithms/C-Plus-Plus', number: 3317,
    title: 'Fixing ternary search on subranges',
    detail: 'Both search variants now calculate probes within the active interval and correctly handle a single remaining element.',
  },
  {
    repo: 'sricharanreddycheruku/ml-failure-lab', number: 80, mergedAt: '2026-12-09T20:19:48Z',
    title: 'Testing ML experiments on macOS',
    detail: 'I added macOS to the GitHub Actions matrix for Python 3.11 through 3.14. Before updating the workflow and README, I ran all 327 tests on my M1 MacBook Air.',
    discussion: { number: 70, comment: '7562347816' },
  },
  {
    repo: 'oscarbol09/jvm-mcp', number: 367, mergedAt: '2026-12-01T01:10:50Z',
    title: 'Fixing Spring Boot Actuator endpoint URLs',
    detail: 'When a base URL already ended in /actuator, the client appended it again and missed the health and metrics endpoints. I fixed how it builds those URLs and added tests for base paths with and without a trailing slash.',
  },
  {
    repo: 'oscarbol09/jvm-mcp', number: 368, mergedAt: '2026-11-29T19:27:15Z',
    title: 'Preserving Hikari pool names in JMX lookups',
    detail: 'Looking up a connection limit could change a pool name containing the literal text “type=Pool”. I fixed the lookup to change only the MBean type and added a regression test for a quoted pool name.',
  },
  {
    repo: 'erkamyaman/rea-games', number: 126, mergedAt: '2026-11-28T07:27:06Z',
    title: 'Fixing the first tap in Mines',
    detail: 'A player could start in Flag mode and never reveal a tile. I fixed the first tap and added regression tests for both a fresh board and a reset.',
  },
  {
    repo: 'erkamyaman/unslop-anything', number: 308, mergedAt: '2026-11-28T07:23:26Z',
    title: 'Catching missing alt text in Angular',
    detail: 'I extended the accessibility checker to recognize PrimeNG images. Tests cover missing descriptions, decorative images and Angular bindings.',
  },
];

const mergeDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' });

export default function Contributions() {
  return (
    <section id="contributions" className="section-padding contributions" aria-labelledby="contributions-heading">
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-3 items-center mb-4 text-graphite font-mono text-sm"><FaGithub aria-hidden="true"/> GitHub activity</div>
        <h2 id="contributions-heading" className="font-display font-semibold text-4xl md:text-6xl tracking-tight mb-8">Open source contributions</h2>
        <ul className="space-y-3">
          {contributions.map(({ repo, number, mergedAt, title, detail, discussion }) => {
            const url = `https://github.com/${repo}`;
            return (
              <li key={`${repo}#${number}`} className="glass relative rounded-2xl px-5 sm:px-7 grid md:grid-cols-[1fr_2fr_auto] items-start gap-3 md:gap-8 py-7">
                <span className="text-sm text-graphite font-mono break-words">{repo.split('/')[1]} #{number}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold">
                    <a href={`${url}/pull/${number}`} className="hover:underline underline-offset-4 after:absolute after:inset-0 after:rounded-2xl">{title}</a>
                  </h3>
                  <p className="text-graphite mt-2 leading-relaxed">{detail}</p>
                  {discussion && (
                    <a className="relative inline-block mt-3 text-sm underline underline-offset-4" href={`${url}/issues/${discussion.number}#issuecomment-${discussion.comment}`}>Issue discussion #{discussion.number}</a>
                  )}
                </div>
                <span className="flex items-center gap-2 text-sm text-graphite"><FaCodeBranch aria-hidden="true"/> {mergedAt ? <>Merged <time dateTime={mergedAt}>{mergeDate.format(new Date(mergedAt))}</time></> : 'Open PR'}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
