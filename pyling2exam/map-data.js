// Visual Concept Map, Study Plan & X-vs-Y Reference Data (Workbook Ch. 1–15 + W13 OOP)

window.PYLING2_CHAPTERS = [
  { id: 'ch01', num: 'Ch. 01', title: 'Unix command line basics', why: 'Navigate files & run scripts reproducibly without a GUI', part: 'I' },
  { id: 'ch02', num: 'Ch. 02', title: 'Unix pipes & redirection', why: 'Chain small programs together — Bash as plumbing', part: 'I' },
  { id: 'ch03', num: 'Ch. 03', title: 'Useful CLI programs (sort, uniq, grep, sed)', why: 'Instant corpus deduplication, search & replacement', part: 'I' },
  { id: 'ch04', num: 'Ch. 04', title: 'Building CLI tools (sys & argparse)', why: 'Make Python scripts behave like native Unix tools', part: 'I' },
  { id: 'ch05', num: 'Ch. 05', title: 'Global commands, PATH & venv', why: 'Run tools anywhere without dependency conflicts', part: 'I' },
  { id: 'ch06', num: 'Ch. 06', title: 'Installable packages & modules', why: 'Share & reuse Python code via pyproject.toml, pip & pipx', part: 'I' },
  { id: 'ch07', num: 'Ch. 07', title: 'Execution & variable scope (LEGB)', why: 'Encapsulate functions & prevent name collisions', part: 'II' },
  { id: 'ch08', num: 'Ch. 08', title: 'Parameter defaults & kwargs', why: 'Flexible function APIs without mutable-default bugs', part: 'II' },
  { id: 'ch09', num: 'Ch. 09', title: 'Tuples, hashability & dict comps', why: 'Fixed records, dict keys & clean key-value transforms', part: 'II' },
  { id: 'ch10', num: 'Ch. 10', title: 'Avoiding indices (zip & enumerate)', why: 'Clean loops that work on ANY iterable, not just lists', part: 'II' },
  { id: 'ch11', num: 'Ch. 11', title: 'Sorting (sort, sorted, key, lambda)', why: 'Rank linguistic items by custom criteria safely', part: 'II' },
  { id: 'ch12', num: 'Ch. 12', title: 'Regex Part 1 (syntax, raw strings, greediness)', why: 'Declarative text pattern matching in one line', part: 'II' },
  { id: 'ch13', num: 'Ch. 13', title: 'Regex Part 2 (groups, spans, backrefs)', why: 'Extract sub-parts, spans & match repeated patterns', part: 'II' },
  { id: 'ch14', num: 'Ch. 14', title: 'Generators, iterators & yield', why: 'Process huge corpora lazily with O(1) memory', part: 'II' },
  { id: 'ch15', num: 'Ch. 15', title: 'Efficiency, Big-O & caching (+ W13 OOP)', why: 'Avoid O(n²) bottlenecks & understand dunders/super()', part: 'II' }
];

window.PYLING2_MAP_LAYERS = [
  {
    layer: 'LAYER 1 // UNIX PLUMBING (DATA FLOWS OUTSIDE PYTHON)',
    nodes: [
      {
        id: 'ch01', label: 'Ch. 01 · Unix Basics',
        why: 'GUI clicking does not scale or reproduce across thousands of corpus files. Bash gives exact, scriptable control over files, folders, and byte/char counts.',
        how: 'pwd, ls -l, cd ~, mkdir -p, touch, rm (-d/-r), cat vs less, globbing (*), wc (-l/-w/-c/-m).',
        trap: 'Unquoted spaces split arguments! `rm this is not important.txt` deletes `important.txt`. Also UTF-8 `é` = 2 bytes (`wc -c` > `wc -m`).'
      },
      {
        id: 'ch02', label: 'Ch. 02 · Pipes & Streams',
        why: 'Instead of writing one giant program, connect single-purpose tools via `stdin` and `stdout` so each stage transforms a stream.',
        how: 'Pipe `|` connects program → program (`stdout` → `stdin`). Redirection `<`, `>`, `>>` connects program ↔ file. `tr` (-d, -c, -s) reads stdin only.',
        trap: 'Never pipe into a filename or redirect into a command! `echo f.txt | wc -m` counts the filename string, NOT file contents.'
      },
      {
        id: 'ch03', label: 'Ch. 03 · sort / uniq / grep / sed',
        why: 'Quickly inspect vocabularies, word frequencies, and regex matches on corpora before writing full Python.',
        how: 'Global dedup = `sort | uniq`; frequency table = `tr -s "\\n\\r\\t " "\\n" | sort -f | uniq -ic | sort -rn`. `grep` searches lines; `sed s/a/b/g` replaces.',
        trap: '`uniq` only collapses ADJACENT duplicates! In `sed`, omitting `g` only replaces the first match on each line.'
      }
    ]
  },
  {
    layer: 'LAYER 2 // MAKING PYTHON A REAL UNIX CITIZEN',
    nodes: [
      {
        id: 'ch04', label: 'Ch. 04 · sys & argparse',
        why: 'Scripts with hardcoded filenames break reuse. `sys.stdin/stdout/stderr` and `argparse` make Python scripts accept pipes, files, and `--help` flags.',
        how: '`sys.stdin` (readable), `sys.stdout` (`print`), `sys.stderr` (errors stay out of `>`), `sys.argv[1:]`, `argparse.ArgumentParser` + `FileType("r")`.',
        trap: '`sys.argv[0]` is always the script name! Errors go to `stderr`, not `stdout`, so `> out.txt` will not capture them.'
      },
      {
        id: 'ch05', label: 'Ch. 05 · #! / PATH / venv',
        why: 'You want to run your tool from any directory without typing `python ...` and without breaking other projects’ package versions.',
        how: '1) `#!/usr/bin/env python`, 2) `chmod +x script`, 3) put in a folder on `$PATH` (`~/.local/bin`). Activating a `venv` prepends its `bin/` to `$PATH`.',
        trap: 'Bash `"$var"` expands variables, `\'$var\'` is literal! Hardcoding a venv path in `#!` breaks when sharing with others.'
      },
      {
        id: 'ch06', label: 'Ch. 06 · Packaging & Modules',
        why: 'Automates Ch. 5 so anyone (or future-you) can install your CLI tool OR `import` your library cleanly with one command.',
        how: '`pyproject.toml` (`[project.scripts]`). `pip install` for importable libraries; `pipx install` for isolated CLI tools; `-e` for editable live source; `if __name__ == "__main__":`.',
        trap: 'Normal install COPIES your code into the venv—edits to your local `.py` have no effect unless you used `-e` or reinstalled!'
      }
    ]
  },
  {
    layer: 'LAYER 3 // PYTHON EXECUTION MODEL & FUNCTION DESIGN',
    nodes: [
      {
        id: 'ch07', label: 'Ch. 07 · Execution & LEGB Scope',
        why: 'Encapsulation keeps functions from clobbering each other’s variables—and knowing functions are objects explains execution order.',
        how: 'Top-to-bottom: `def` creates a function object (doesn’t run body). Lookup: Local → Enclosing (where DEFINED!) → Global → Builtins. `if`/`for` create NO scope.',
        trap: 'All-or-nothing rule: assigning to `x` anywhere in a `def` (even `x += 1`!) makes `x` strictly local for the ENTIRE function → `UnboundLocalError`!'
      },
      {
        id: 'ch08', label: 'Ch. 08 · Defaults & Keyword Args',
        why: 'Default parameter values keep function calls clean while allowing overrides via positional or keyword arguments.',
        how: 'Defaults live in `def` header (non-defaults first!). Keyword args live in the CALL (any order after positionals). Defaults live in `func.__defaults__`.',
        trap: 'Defaults are evaluated ONCE at `def` time! `def f(x, l=[]):` shares ONE list across calls. Always use `l=None` + `if l is None: l = []`.'
      }
    ]
  },
  {
    layer: 'LAYER 4 // DATA STRUCTURES, ITERATION & RANKING',
    nodes: [
      {
        id: 'ch09', label: 'Ch. 09 · Tuples & Hashability',
        why: 'Fixed records shouldn’t mutate—and dicts/sets need stable hash codes to look up keys in O(1) time.',
        how: 'Commas create tuples (`a = 1,`). Dict comps: `{k: v for k, v in d.items() if ...}`. `dict(pairs)` accepts any iterable of 2-item sequences.',
        trap: 'A tuple containing a list `([1], 2)` is NOT hashable! `(x for x in ...)` makes a generator, NOT a tuple!'
      },
      {
        id: 'ch10', label: 'Ch. 10 · zip & enumerate',
        why: 'Avoiding `range(len(x))` makes loops cleaner and lets them work on ANY iterable (sets, dicts, files, generators—not just indexable lists).',
        how: '`zip(a, b)` pairs lazily up to shortest (or `strict=True`). Bigrams: `zip(w, w[1:])`. Unzip: `a, b = zip(*pairs)`. `enumerate(x)` yields `(i, item)`.',
        trap: '`enumerate(my_dict)` yields `(0, key)`, NOT `(key, val)`! `zip` returns a lazy iterator (no `len()`, no indexing).'
      },
      {
        id: 'ch11', label: 'Ch. 11 · Sorting & lambda',
        why: 'Separate the ranking criterion (`key=`) from the original elements so you can sort by length, count, suffix, or multiple tie-breakers.',
        how: '`list.sort()` = in-place, returns `None`. `sorted(iter, key=...)` = new list, works on any iterable. `key=lambda x: (x[1], x[0])`, `operator.itemgetter`.',
        trap: '`x = x.sort()` sets `x = None`! Pass `key=len` (NOT `len()`). Uppercase ASCII sorts BEFORE lowercase (`"Z" < "a"`).'
      }
    ]
  },
  {
    layer: 'LAYER 5 // TEXT PATTERNS, LAZY STREAMS & SCALE',
    nodes: [
      {
        id: 'ch12', label: 'Ch. 12 · Regex Basics',
        why: 'Describe complex linguistic patterns declaratively instead of writing brittle nested loops.',
        how: 'Always use raw strings `r\'...\'` (or `fr\'...\'`). `.`, `[a-z]`, `[^...]`, `\\d`, `\\w`, `\\s`, `\\b`, `*`, `+`, `?`, `|`. Greedy & non-overlapping.',
        trap: 'Without `r\'...\'`, Python eats `\\b` as backspace BEFORE `re` sees it! Dot `.` inside `[.]` is a literal period.'
      },
      {
        id: 'ch13', label: 'Ch. 13 · Groups, Spans & Backrefs',
        why: 'Extract only the target sub-string (e.g. stem before `-ly`), locate character spans, and catch repeated words/syllables.',
        how: '`re.finditer` → `Match` objects (`m.group(0/1)`, `m.span()`). `re.sub`, `re.split`. `(?:...)` non-capturing, `\\1` backreference, `(?i)`, `(?<!Dr)\\.`.',
        trap: 'Capturing parens hijack `re.findall`: `re.findall(r\'(a)b\', \'abab\')` returns `[\'a\', \'a\']`! `(a)+` captures only the last single `a`.'
      },
      {
        id: 'ch14', label: 'Ch. 14 · Generators & yield',
        why: 'Loading huge files with `.read()` or list comps crashes RAM and delays output. Lazy generators stream 1 item at a time in O(1) space.',
        how: 'Iterable (`__iter__`) vs Iterator (`__next__`, one-shot!). Generator expr `(x for x in ...)` & `def` with `yield`. `for` = `iter()` + `next()` until `StopIteration`.',
        trap: 'A second `for` loop over a generator or `sys.stdin` yields NOTHING (already exhausted)! `len(gen)` crashes.'
      },
      {
        id: 'ch15', label: 'Ch. 15 · Big-O, Caching & W13 OOP',
        why: 'One accidental O(n²) loop or repeated `spacy.load()` turns a 2-second script into a multi-day hang. Caching trades space for speed.',
        how: 'Hoist setup out of loops, early `return`/`break`, `set`/`dict` (`O(1)` avg) vs `list` (`O(n)`), `Counter` (`O(n)`), `@functools.cache`. W13 OOP: `class fakeint(int)` + `super()`.',
        trap: '`tokens.count(t)` inside a loop over tokens is `O(n²)`! A nested loop over a FIXED 7-day list is still `O(n)`, NOT `O(n²)`.'
      }
    ]
  }
];

window.PYLING2_PLAN = [
  {
    id: 'p1',
    title: 'PHASE 1 // HIGH-LEVEL MENTAL MAP (WHY EVERYTHING EXISTS)',
    time: 'Sat Morning – Early Afternoon (~2.5 hrs)',
    items: [
      { id: 'p1-1', text: 'Read all green "WHY IT EXISTS" boxes + 6 diagrams in pylings2-study-guide.pdf (skip memorizing syntax—just place all 15 chapters in the right mental buckets).' },
      { id: 'p1-2', text: 'Click through every node in the Visual Map tab here so you see how Unix (Ch. 1–6) connects into Python execution, data structures, regex, generators, and Big-O.' },
      { id: 'p1-3', text: 'In Quiz tab, filter to [ Tier 1: WHY & Basics ] and run a quick sweep across Ch. 01–15 to verify every high-level concept clicks.' }
    ]
  },
  {
    id: 'p2',
    title: 'PHASE 2 // FINISH CH. 14–15 & RAMP UP DIFFICULTY (TIER 2)',
    time: 'Sat Late Afternoon – Evening (~2.5 hrs)',
    items: [
      { id: 'p2-1', text: 'Close your 2 unfinished Pensum chapters first: read Ch. 14 (Generators & yield) and Ch. 15 (Efficiency, Big-O & caching + W13 fakeint OOP) carefully in the Study Guide.' },
      { id: 'p2-2', text: 'Drill Ch. 14 and Ch. 15 in the Quiz tab until both progress bars hit 100%.' },
      { id: 'p2-3', text: 'Switch Quiz filter to [ Tier 2: Trace & Traps ] and drill the classic bug/trace chapters: Ch. 07 (LEGB / UnboundLocalError), Ch. 08 (mutable defaults), Ch. 09 (tuples/hashability), Ch. 11 (sort vs sorted).' }
    ]
  },
  {
    id: 'p3',
    title: 'PHASE 3 // SPECIALIZE & PEN-ON-PAPER PRACTICE (TIER 3)',
    time: 'Sun Morning – Afternoon (~3.5 hrs, with real breaks)',
    items: [
      { id: 'p3-1', text: 'Drill Ch. 02–06 (Pipes, tr/sort/uniq/grep/sed, sys/argparse, #!/PATH/venv/pipx) — especially predicting Bash pipeline outputs & quoting rules.' },
      { id: 'p3-2', text: 'Drill Ch. 10 (zip/enumerate) and Ch. 12–13 (Regex raw strings, findall+groups trap, (?:...), \\1 backreferences) across ALL tiers.' },
      { id: 'p3-3', text: 'Grab REAL pen & paper! Filter Quiz tab to [ Tier 3: Write on Paper ] and hand-write your answers before clicking Reveal (remember: tiny syntax typos are forgiven; logic & structure earn the grade!).' }
    ]
  },
  {
    id: 'p4',
    title: 'PHASE 4 // EXAM SIMULATION & CALM FINAL SWEEP',
    time: 'Sun Evening (~1 hr) + Mon 09:00–11:15 (Exam is 12:00!)',
    items: [
      { id: 'p4-1', text: 'Sunday evening: run [ Big Review (25 Key Exam Qs) ] on paper from start to finish like a mini mock exam.' },
      { id: 'p4-2', text: 'Monday 09:00–10:30: clear every item sitting in [ Missed Questions ] until it hits 0.' },
      { id: 'p4-3', text: 'Monday 10:30–11:15: skim Page 4 of pyling2-cheatsheet.pdf (15 X-vs-Y contrasts + Top 8 Traps). Stop by 11:15, eat properly, head to P.J. Veth 1.01 for 12:00!' }
    ]
  }
];

window.PYLING2_X_VS_Y = [
  ['01. Pipe | vs. Redir > / >>', '| connects program stdout → next program stdin.', '> overwrites file; >> appends to file; < reads file into stdin.'],
  ['02. tr vs. sed', 'tr maps/deletes/squeezes single characters (stdin only).', 'sed runs regex find-and-replace per line (s/pat/repl/g).'],
  ['03. "..." vs. \'...\' (Bash)', 'Double quotes expand $variables inside the string.', 'Single quotes are strictly literal (Bash ignores $ and *).'],
  ['04. pip vs. pipx', 'pip installs libraries into active venv so you can import them.', 'pipx installs a CLI app in its own isolated venv + shim on PATH.'],
  ['05. Normal vs. -e install', 'Normal install copies source into venv (edits do not apply).', 'Editable (-e) links live local source files directly.'],
  ['06. def vs. if / for scope', 'def creates an encapsulated local scope.', 'if / for create NO scope — variables leak into enclosing scope.'],
  ['07. Defaults vs. Kwargs', 'Defaults live in def header (evaluated ONCE at def time!).', 'Keyword args live in the function call (any order after positionals).'],
  ['08. List vs. Tuple', 'List: mutable, unhashable, dynamic homogeneous sequence.', 'Tuple: immutable, hashable (if elements are), fixed record.'],
  ['09. .sort() vs. sorted()', '.sort(): list-only, mutates in-place, returns None.', 'sorted(): accepts any iterable, returns a brand-new sorted list.'],
  ['10. \'...\' vs. r\'...\'', 'Normal string: Python parses \\b, \\t before re sees it.', 'Raw string: passes backslashes untouched to re.'],
  ['11. findall vs. finditer', 'findall: returns list of strings (or group tuples if (...) used!).', 'finditer: lazy iterator of Match objects (.group(), .span()).'],
  ['12. (...) vs. (?:...)', '(...): groups precedence AND captures (changes findall output!).', '(?:...): precedence only; non-capturing group.'],
  ['13. Iterable vs. Iterator', 'Iterable: implements __iter__, loop repeatedly, NO next().', 'Iterator: implements __next__, lazy one-shot, exhausts!'],
  ['14. [...] vs. (...) comp.', 'List comp: eager, stores all items in RAM (O(n) space).', 'Generator expr: lazy, yields 1 item at a time (O(1) space).'],
  ['15. x in list vs. x in set', 'x in list: linear scan O(n).', 'x in set / k in dict: hash table lookup O(1) average!']
];

// Cross-chapter links for the Visual Map. Each one names the workbook exercise(s)
// that make the link, so the map can be checked against the workbook.
window.PYLING2_MAP_LINKS = [
  { a: 'ch01', b: 'ch02', ex: '2.11', why: 'Single commands from Ch. 1 (`cat`, `wc`) become stages in a pipeline: `cat abc.txt | wc -l`.' },
  { a: 'ch01', b: 'ch05', ex: '1.31–1.32 · 5.16', why: 'Quoting, twice: unquoted spaces split a filename into several arguments (1.31); `"$var"` expands but `\'$var\'` stays literal (5.16).' },
  { a: 'ch02', b: 'ch03', ex: '3.4 · 3.7', why: 'The `tr` tokenizer from Ch. 2 feeds `sort | uniq` to build a global vocabulary.' },
  { a: 'ch02', b: 'ch04', ex: '4.1–4.2', why: 'A Python script joins a pipeline: it reads `sys.stdin` and its `print` output goes to the next program.' },
  { a: 'ch03', b: 'ch04', ex: '4.25', why: 'Rebuild the four input modes of `wc` in Python: a filename in `sys.argv[1]`, otherwise `sys.stdin` (pipe, redirect, typing).' },
  { a: 'ch04', b: 'ch05', ex: '5.3 · 5.8', why: 'Your Ch. 4 script becomes a command: shebang, `chmod +x`, and a folder on `PATH`.' },
  { a: 'ch05', b: 'ch06', ex: '6.1 · 6.9', why: 'Packaging automates Ch. 5: `pyproject.toml` + `pip`/`pipx` set up the command and the venv for you.' },
  { a: 'ch04', b: 'ch06', ex: '6.7', why: 'A real package\'s CLI is plain `argparse`: cowsay\'s `__main__.py` defines its options exactly like your Ch. 4 tools.' },
  { a: 'ch06', b: 'ch07', ex: '6.31 · 7.20', why: '`import vocex` gives a module object with its own global namespace; `globals()` shows that namespace as a dict.' },
  { a: 'ch07', b: 'ch08', ex: '8.1', why: 'Ch. 8 builds on Ch. 7\'s parameter vs. argument distinction: a default is a parameter\'s fallback argument.' },
  { a: 'ch04', b: 'ch08', ex: '8.19', why: 'Two kinds of default: `argparse` `default=15` on the command line vs. `budget=15` in a `def`. How do they relate?' },
  { a: 'ch08', b: 'ch11', ex: '8.3 · 11.9', why: '`sorted(..., key=None, reverse=False)`: `key` and `reverse` are keyword arguments with defaults.' },
  { a: 'ch09', b: 'ch10', ex: '10.10', why: '`zip` yields tuples, so `dict(zip(names, counts))` builds a dict from two lists.' },
  { a: 'ch09', b: 'ch11', ex: '11.8 · 11.27', why: 'Tuples compare left to right, so a key that returns a tuple sorts by several criteria (initial, then count).' },
  { a: 'ch09', b: 'ch14', ex: '9.8 · 14.7', why: 'There is no tuple comprehension: `(x for x in ...)` is a generator expression.' },
  { a: 'ch09', b: 'ch15', ex: '9.11 · 15.9–15.10', why: 'Hashable keys make dict/set lookup O(1); `Counter` counts in one pass where `tokens.count` in a loop is O(n²).' },
  { a: 'ch10', b: 'ch14', ex: '10.9 · 14.19', why: '`zip`/`enumerate` produce tuples "on the fly": they are lazy iterators, like generators.' },
  { a: 'ch04', b: 'ch10', ex: '10.25', why: 'CLI tool: `argparse` takes two files (`-` = stdin) and pairs their lines with `zip`, tab-separated.' },
  { a: 'ch04', b: 'ch11', ex: '11.13', why: 'CLI tool: sort `sys.stdin` lines by a character count given as `--chars`, with `--reverse`.' },
  { a: 'ch03', b: 'ch11', ex: '11.28–11.29', why: 'Append a Python sorter to the `tr | sort | uniq` vocabulary pipeline (by initial, then length).' },
  { a: 'ch03', b: 'ch12', ex: '12.1', why: '`grep \'[aeiou][aeiou]*\'` is a regex on the command line; `re` does the same inside Python.' },
  { a: 'ch03', b: 'ch13', ex: '13.2–13.4', why: '`re.sub` is Python\'s `sed s/…/…/g`; `grep -P` and `sed -E` take nearly Python-style regexes.' },
  { a: 'ch12', b: 'ch13', ex: '13.16 · 13.19', why: '`findall` returns strings, or group tuples once you add `(...)`; `finditer` returns Match objects with spans.' },
  { a: 'ch10', b: 'ch13', ex: '13.25–13.26', why: 'Loop over `finditer` matches with `enumerate`/`zip`, and unzip spans with `zip(*...)`.' },
  { a: 'ch04', b: 'ch14', ex: '14.23–14.25', why: '`sys.stdin` is a one-shot iterator: a second loop gets nothing, and `.read()` loads everything into memory.' },
  { a: 'ch14', b: 'ch15', ex: '15.10', why: 'Space efficiency: stream line by line with generators instead of building lists or copies.' }
];

// Per-chapter "predict the output" exercises from the workbook: the closest thing to the pen-on-paper exam.
window.PYLING2_MAP_REDO = {
  ch01: [['1.28', 'Does `rm -d folder/subfolder` delete one folder or both?'], ['1.31', '`touch this file name containing spaces.txt`: how many files?'], ['1.47', '`ééééé` through `wc -c` vs. `wc -m`']],
  ch02: [['2.14', 'Predict the difference between two `wc` commands on `abc.txt`'], ['2.18', 'Redirect input and output on one command'], ['2.23', 'Predict a `tr -d` pipeline; say it in plain English']],
  ch03: [['3.2', 'Why does `uniq` not remove all duplicates here?'], ['3.8', '`tr` output piped into `sort | uniq`'], ['3.16', 'What does `fold -w 1 | sort -f | uniq -i -c | sort -r -n` compute?']],
  ch04: [['4.5', '`.read()` vs. looping line by line: both on `sys.stdin`?'], ['4.25', 'Write a script callable in all four ways `wc` is']],
  ch05: [['5.15', 'Forget the `$` when using a variable'], ['5.16', '`echo "$greeting"` vs. `echo \'$greeting\'`'], ['5.17', '`greeting="$greeting How are you?"`']],
  ch06: [['6.14', 'Edit the installed `vocex.py`: does the command change?'], ['6.31', 'After `import vocex`, what is `type(vocex)`?']],
  ch07: [['7.14', 'Assign to a name both globally and locally'], ['7.29', 'Predict the entire printed output (scope)'], ['7.31', 'Predict the output, then check your working again']],
  ch08: [['8.8', 'Predict the output of calls with defaults'], ['8.11', 'The mutable default `[]`'], ['8.18', 'All valid ways to call a function with defaults']],
  ch09: [['9.7', 'Optional parentheses: when is it a tuple?'], ['9.9', 'A puzzling tuple expression, explained'], ['9.23', '`list(dict(list_of_pairs))`: back where you started?']],
  ch10: [['10.14', '`list(zip(s, s[1:]))` and friends on `\'abcdef\'`'], ['10.20', 'Predict the output of a zip loop'], ['10.23', '`list(enumerate(\'abcd\'))` and variants']],
  ch11: [['11.14', '`sorted([\'DEF\', \'abc\', ...])`: result or error?'], ['11.20', 'Sorting with `key=lambda x: -x` and similar'], ['11.22', 'Why square brackets in this key?']],
  ch12: [['12.6', 'Which substrings does each regex match?'], ['12.9', 'Where does `ab+c*d` match?'], ['12.22', '`len` of strings with `\\t` and raw strings']],
  ch13: [['13.17', 'Same spans, different `findall` results'], ['13.19', '`(a+)(b+)` vs. `(a)+(b)+` with `findall`'], ['13.30', 'What does `(\\b\\w+\\b)\\s\\1` match?']],
  ch14: [['14.9', 'Swap a list for a generator: what changes?'], ['14.23', 'Reading `sys.stdin` twice goes wrong: fix it'], ['14.24', 'Rank four versions by memory use']],
  ch15: [['15.3', 'Quit the loop early with `return`'], ['15.10', '`tokens.count` vs. `Counter`: which is faster?'], ['15.11', 'How does the run time grow with the input size?']]
};
