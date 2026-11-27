import { splitLinks } from '../inlineLinks';

let failed = 0;

function check(name: string, actual: unknown, expected: unknown) {
  const got = JSON.stringify(actual);
  const want = JSON.stringify(expected);
  if (got === want) {
    console.log(`  ✓ ${name}`);
    return;
  }
  console.error(`  ✗ ${name}: got ${got}, expected ${want}`);
  failed++;
}

console.log('Inline link tests');

check('an empty paragraph has no pieces', splitLinks(''), []);

check('plain text stays one piece', splitLinks('just words'), [{ kind: 'text', text: 'just words' }]);

check('a link in the middle splits into three', splitLinks('Breader ([breader.site](https://breader.site)) had'), [
  { kind: 'text', text: 'Breader (' },
  { kind: 'link', text: 'breader.site', url: 'https://breader.site' },
  { kind: 'text', text: ') had' },
]);

check('a link alone is one piece', splitLinks('[a](https://a.com)'), [
  { kind: 'link', text: 'a', url: 'https://a.com' },
]);

check('two links in a row', splitLinks('[a](https://a.com) and [b](http://b.com/x?y=1)'), [
  { kind: 'link', text: 'a', url: 'https://a.com' },
  { kind: 'text', text: ' and ' },
  { kind: 'link', text: 'b', url: 'http://b.com/x?y=1' },
]);

check('javascript addresses stay plain text', splitLinks('[x](javascript:alert(1))'), [
  { kind: 'text', text: '[x](javascript:alert(1))' },
]);

check('a relative address stays plain text', splitLinks('[x](/scratchpad)'), [
  { kind: 'text', text: '[x](/scratchpad)' },
]);

check('brackets without an address stay plain text', splitLinks('arrays like [1, 2] are fine'), [
  { kind: 'text', text: 'arrays like [1, 2] are fine' },
]);

check('an unclosed link stays plain text', splitLinks('[a](https://a.com'), [
  { kind: 'text', text: '[a](https://a.com' },
]);

check('odd characters in link text survive', splitLinks('[$0 <b> & "x"](https://a.com)'), [
  { kind: 'link', text: '$0 <b> & "x"', url: 'https://a.com' },
]);

check('a very long paragraph with no links stays one piece', splitLinks('a'.repeat(20000)).length, 1);

if (failed > 0) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
