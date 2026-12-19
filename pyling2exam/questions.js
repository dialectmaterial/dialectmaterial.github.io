// 105 workbook-grounded questions for Python for Linguists 2 (Ch. 01–15 + W13 OOP)
// tier: 1 = WHY & Foundations, 2 = Trace & Traps, 3 = Write on Paper / Combine
// type: 'mc' (multiple choice) | 'paper' (pen-on-paper trace or write + self-grade)

window.PYLING2_QUESTIONS = [
  // ==================== CH01: UNIX COMMAND LINE BASICS ====================
  {
    id: 'ch01-1', ch: 'ch01', ref: 'Ex. 1.5', tier: 1, type: 'mc', bigReview: false,
    prompt: 'WHY do academic Python/NLP programs usually have a Terminal User Interface (TUI) instead of a Graphical User Interface (GUI)?',
    options: [
      'Python cannot build graphical user interfaces at all.',
      'Building a GUI takes extra work and is often unnecessary or counterproductive when you want reproducible, scriptable pipelines.',
      'Linux servers cannot run Python code that prints text.',
      'TUIs automatically make every Python algorithm run in O(1) time.'
    ],
    answer: 1,
    why: 'A TUI lets you automate, pipe, and reproduce corpus analyses across thousands of files in one command. Building a pretty GUI costs extra effort and gets in the way of automation.'
  },
  {
    id: 'ch01-2', ch: 'ch01', ref: 'Ex. 1.8–1.9', tier: 1, type: 'mc', bigReview: false,
    prompt: 'What is the difference between an absolute path and a relative path in Unix, and what does ~ expand to?',
    options: [
      'Absolute paths start from / (e.g. /home/user); relative paths start from your current working directory (pwd); ~ is shorthand for /home/<username>.',
      'Absolute paths use backslashes; relative paths use forward slashes; ~ means the parent folder.',
      'Absolute paths only point to files; relative paths only point to folders; ~ means the root directory /.',
      'They are identical in Bash as long as you run pwd first.'
    ],
    answer: 0,
    why: 'Absolute paths always pinpoint the exact same location from the root / regardless of where you are. Relative paths depend on your current working directory (pwd). ~ expands to your home directory.'
  },
  {
    id: 'ch01-3', ch: 'ch01', ref: 'Ex. 1.17–1.22', tier: 1, type: 'mc', bigReview: false,
    prompt: 'Which command creates a deeply nested directory structure a/b/c in one go, and what does touch do on an ALREADY existing file?',
    options: [
      'mkdir a/b/c ; touch deletes the file contents.',
      'mkdir -p a/b/c ; touch updates the file’s "last modified" timestamp without erasing its contents.',
      'touch -p a/b/c ; touch creates a backup copy.',
      'mkdir -r a/b/c ; touch converts it into a directory.'
    ],
    answer: 1,
    why: 'Without -p (--parents), mkdir fails if intermediate folders do not exist yet. touch creates an empty file if missing, or simply bumps the last-modified timestamp if it already exists.'
  },
  {
    id: 'ch01-4', ch: 'ch01', ref: 'Ex. 1.33', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Your folder contains TWO files: "this is not important.txt" and "important.txt". What happens when you run this unquoted command?',
    code: '$ rm this is not important.txt',
    options: [
      'It deletes only "this is not important.txt".',
      'Bash refuses to run rm because of spaces.',
      'Bash splits on spaces into 4 separate arguments — deleting important.txt (and warning that this, is, not do not exist)!',
      'It deletes every .txt file in the folder.'
    ],
    answer: 2,
    why: 'Spaces separate arguments in Bash! Always quote filenames with spaces ("this is not important.txt") — or avoid spaces in filenames altogether.'
  },
  {
    id: 'ch01-5', ch: 'ch01', ref: 'Ex. 1.45–1.47', tier: 2, type: 'mc', bigReview: true,
    prompt: 'You create a UTF-8 file containing only "ééééé" (plus Unix trailing newline). How do wc -c (bytes) and wc -m (characters) compare?',
    options: [
      'Both output 5.',
      'wc -m outputs 6 (5 chars + newline), while wc -c outputs 11 (each é takes 2 bytes + 1 byte newline).',
      'wc -c outputs 5, while wc -m outputs 10.',
      'wc -c and wc -m always produce identical numbers on text files.'
    ],
    answer: 1,
    why: 'One byte is only 8 bits (256 values), not enough for all alphabets, so UTF-8 encodes accented characters like é in 2 bytes. Plus Unix files end with a trailing newline character (\\n).'
  },
  {
    id: 'ch01-6', ch: 'ch01', ref: 'Ex. 1.14 & 1.37', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Why is less often preferred over cat for inspecting a huge text file, and what does ls a*.p* match?',
    options: [
      'less opens a clean pager (press q to quit without cluttering the terminal); ls a*.p* matches files starting with "a" whose extension starts with "p" (like annoying.pdf and abc.py).',
      'less edits files in place; ls a*.p* only matches .py files.',
      'less only prints the first 5 lines; ls a*.p* is invalid because only one wildcard * is allowed.',
      'cat only works on binary files; less only works on text files.'
    ],
    answer: 0,
    why: 'cat dumps the entire file into your terminal scrollback, whereas less is a pager that leaves your terminal clean on exit. Globbing allows multiple * wildcards in one pattern.'
  },
  {
    id: 'ch01-7', ch: 'ch01', ref: 'Ex. 1.26–1.34', tier: 3, type: 'paper', bigReview: false,
    prompt: 'On paper: Write single Bash commands to (a) list all .txt files inside any direct subfolder of the current directory, (b) safely delete a file named "my draft.txt", and (c) remove an empty nested folder folder/subfolder without deleting folder.',
    hint: 'Think globbing across folders (*/...), quoting spaces, and rm -d.',
    modelAnswer: '(a) ls */*.txt\n(b) rm "my draft.txt"   (or rm \'my draft.txt\')\n(c) rm -d folder/subfolder',
    why: 'Globbing works on folder names too (*/*.txt). Quotes protect spaces from Bash word splitting. rm -d deletes only the targeted empty directory (subfolder), leaving parent folder intact.'
  },

  // ==================== CH02: UNIX PIPES & REDIRECTION ====================
  {
    id: 'ch02-1', ch: 'ch02', ref: 'Ex. 2.15–2.17', tier: 1, type: 'mc', bigReview: true,
    prompt: 'What is the fundamental conceptual difference between piping (|) and redirection (<, >, >>)?',
    options: [
      'Piping (|) connects a program’s stdout to another PROGRAM’s stdin; redirection connects a program to a FILE (< reads, > overwrites, >> appends).',
      'Piping works only on files; redirection works only between programs.',
      'Piping overwrites files; redirection appends to files.',
      'They are interchangeable synonyms in Bash.'
    ],
    answer: 0,
    why: 'Remember: | is program → program, while < / > / >> is program ↔ file. Accidentally running cat file.txt > wc creates/overwrites a file literally named "wc"!'
  },
  {
    id: 'ch02-2', ch: 'ch02', ref: 'Ex. 2.10', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Suppose your folder has 3 .txt files. How do the outputs of these two commands differ?',
    code: '$ wc -l *.txt\n$ cat *.txt | wc -l',
    options: [
      'They print identical output.',
      'wc -l *.txt prints a line count for EACH file plus a total line; cat *.txt | wc -l prints a SINGLE combined number.',
      'cat *.txt | wc -l crashes because wc cannot read from a pipe.',
      'wc -l *.txt counts words while cat *.txt | wc -l counts lines.'
    ],
    answer: 1,
    why: 'In the first command, Bash expands *.txt into 3 filename arguments for wc. In the second, cat glues all 3 files into one continuous stdin stream, so wc only sees one anonymous stream.'
  },
  {
    id: 'ch02-3', ch: 'ch02', ref: 'Ex. 2.14 & 2.30', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Predict the difference between these three commands (assuming helloworld.py prints "Hello, world!"): ',
    code: '1) $ python helloworld.py | wc\n2) $ cat helloworld.py | wc\n3) $ echo helloworld.py | wc',
    options: [
      'All three count the lines/words/bytes of the Python source code.',
      '(1) counts the program’s printed output ("Hello, world!"), (2) counts the source code inside helloworld.py, (3) counts the literal filename string "helloworld.py"!',
      '(1) and (3) are identical; (2) executes the script.',
      '(3) fails because echo cannot be piped.'
    ],
    answer: 1,
    why: 'Classic exam trap! echo just prints its literal text argument; cat prints file contents; python executes the script and pipes its stdout.'
  },
  {
    id: 'ch02-4', ch: 'ch02', ref: 'Ex. 2.11', tier: 2, type: 'mc', bigReview: false,
    prompt: 'In plain English, what does the final number printed by this pipeline represent?',
    code: '$ cat *.txt | wc -w | wc -m',
    options: [
      'The total number of characters in all .txt files.',
      'The total number of words in all .txt files.',
      'The number of DIGITS in the total word count (plus 1 for the trailing newline)!',
      'The average word length across all .txt files.'
    ],
    answer: 2,
    why: 'wc -w outputs a single number like "14502\\n". Piping that into wc -m counts the characters of that number string (5 digits + 1 newline = 6)!'
  },
  {
    id: 'ch02-5', ch: 'ch02', ref: 'Ex. 2.20–2.23', tier: 2, type: 'mc', bigReview: true,
    prompt: 'What does this pipeline do in plain English (note: tr only reads from stdin)?',
    code: '$ tr -d -c "aeiouAEIOU" | wc -m',
    options: [
      'Deletes all vowels and counts the remaining consonants.',
      'Deletes everything EXCEPT vowels (-d delete, -c complement), then counts how many vowels were in the input!',
      'Replaces every vowel with a newline and counts lines.',
      'Squeezes repeated vowels into single vowels.'
    ],
    answer: 1,
    why: 'tr -d deletes characters; adding -c (complement) flips the set to "everything NOT in aeiouAEIOU". Only vowels survive into wc -m.'
  },
  {
    id: 'ch02-6', ch: 'ch02', ref: 'Ex. 2.24–2.25', tier: 2, type: 'mc', bigReview: false,
    prompt: 'What does tr -s "\\n\\r\\t " "\\n" achieve, and what is its main linguistic shortcoming?',
    options: [
      'It is a crude word tokenizer (squeezes any whitespace run into 1 newline), but it leaves punctuation attached to words and cannot handle contractions/multi-word expressions properly.',
      'It removes all vowels from a text.',
      'It converts Unix line endings to Windows line endings.',
      'It sorts all words alphabetically.'
    ],
    answer: 0,
    why: '-s squeezes repeated replacement characters into one, turning spaces/tabs/blank lines into one token per line — fast, but too simplistic for punctuation, hyphenation, or contractions.'
  },
  {
    id: 'ch02-7', ch: 'ch02', ref: 'Ex. 2.32–2.34', tier: 3, type: 'paper', bigReview: false,
    prompt: 'On paper: Write a short Python script that reads lines from sys.stdin and prints, for each line, the count of vowels (case-insensitive) in that line. Then write a Bash command that feeds book.txt into it and APPENDS the counts to vowel_counts.txt.',
    hint: 'import sys; loop for line in sys.stdin; use >> to append.',
    modelAnswer: 'import sys\n\nfor line in sys.stdin:\n    count = sum(1 for ch in line.lower() if ch in "aeiou")\n    print(count)\n\n# Bash (append with >>):\n$ python count_vowels.py < book.txt >> vowel_counts.txt\n# (or: cat book.txt | python count_vowels.py >> vowel_counts.txt)',
    why: 'Iterating over sys.stdin works seamlessly with both piping (|) and input redirection (<), and >> appends stdout to an existing file without overwriting.'
  },

  // ==================== CH03: USEFUL CLI PROGRAMS ====================
  {
    id: 'ch03-1', ch: 'ch03', ref: 'Ex. 3.1–3.4', tier: 1, type: 'mc', bigReview: true,
    prompt: 'Why does piping unsorted lines directly into uniq fail to remove all duplicates?',
    options: [
      'uniq is case-insensitive by default.',
      'uniq ONLY removes ADJACENT duplicate lines — you must run sort first (sort | uniq) to bring identical lines next to each other!',
      'uniq only counts duplicates unless you pass -d.',
      'uniq requires a filename argument and ignores stdin.'
    ],
    answer: 1,
    why: 'uniq scans line by line comparing each line only to the immediately preceding line (O(1) memory!). Sorting first groups duplicates together so uniq collapses them globally.'
  },
  {
    id: 'ch03-2', ch: 'ch03', ref: 'Ex. 3.11–3.13', tier: 2, type: 'mc', bigReview: true,
    prompt: 'You want a case-insensitive word frequency list from book.txt sorted with the MOST frequent word at the top. Which pipeline is right?',
    options: [
      'cat book.txt | tr -s "\\n\\r\\t " "\\n" | uniq -c | sort',
      'cat book.txt | tr -s "\\n\\r\\t " "\\n" | sort -f | uniq -i -c | sort -r -n',
      'cat book.txt | sort -rn | uniq | tr " " "\\n"',
      'grep -c book.txt | sort -n'
    ],
    answer: 1,
    why: 'Tokenize with tr -s → sort -f (case-insensitive so duplicates are adjacent) → uniq -i -c (count adjacent matches ignoring case) → sort -r -n (numeric descending, so 100 comes before 20!).'
  },
  {
    id: 'ch03-3', ch: 'ch03', ref: 'Ex. 3.16', tier: 2, type: 'mc', bigReview: false,
    prompt: 'What does this pipeline output when you echo a sentence into it?',
    code: '$ fold -w 1 | sort -f | uniq -i -c | sort -r -n',
    options: [
      'The longest words in the text.',
      'A case-insensitive character frequency list, sorted from most frequent character to least frequent.',
      'Only the first character of every line.',
      'The number of lines wrapped to 1 word per line.'
    ],
    answer: 1,
    why: 'fold -w 1 wraps text to width 1 (putting every single character on its own line!), then sort -f | uniq -i -c | sort -r -n counts and ranks them by frequency.'
  },
  {
    id: 'ch03-4', ch: 'ch03', ref: 'Ex. 3.19–3.20', tier: 1, type: 'mc', bigReview: false,
    prompt: 'file text.txt reports "ASCII text, with CRLF line terminators". What does that mean and how do you fix it with tr?',
    options: [
      'It uses Windows line endings (\\r\\n instead of Unix \\n); fix by deleting carriage returns: tr -d \'\\r\' < text.txt > clean.txt.',
      'The file is corrupted and cannot be read by Python.',
      'It has UTF-8 characters; fix with tr -s "\\n".',
      'It uses Unix line endings; no fix is ever needed.'
    ],
    answer: 0,
    why: 'Windows historically uses CRLF (\\r\\n) while Unix uses LF (\\n). Extra \\r characters can subtly break CLI tools and regexes; tr -d \'\\r\' strips them cleanly.'
  },
  {
    id: 'ch03-5', ch: 'ch03', ref: 'Ex. 3.23 & 3.28', tier: 2, type: 'mc', bigReview: false,
    prompt: 'What is the difference between grep \'the street\' book.txt and grep the street book.txt?',
    options: [
      'No difference — grep always joins multiple words into one phrase.',
      'With quotes, grep searches book.txt for the phrase "the street". Without quotes, grep searches TWO files ("street" and "book.txt") for the pattern "the"!',
      'Single quotes tell Bash to expand variables inside the pattern.',
      'grep only matches whole words, so neither matches "there".'
    ],
    answer: 1,
    why: 'Without quotes, Bash splits "the" and "street" into separate arguments, so grep treats "street" as a filename! Also note: grep matches substrings ("the" matches "there" and "lathes").'
  },
  {
    id: 'ch03-6', ch: 'ch03', ref: 'Ex. 3.33, 3.39, 3.40', tier: 2, type: 'mc', bigReview: true,
    prompt: 'In sed \'s/brown/purple/g\', what does the trailing g flag mean, and how does sed differ from tr?',
    options: [
      'g means replace ALL occurrences on EACH line (without g, only the 1st match per line is replaced). sed replaces regex patterns; tr only maps/deletes individual characters.',
      'g means replace across the entire file instead of only line 1; sed and tr do the exact same thing.',
      'g means case-insensitive global match; tr works on regexes while sed works only on single chars.',
      'g prints only matching lines like grep.'
    ],
    answer: 0,
    why: 'sed processes line by line: s/a/b/ replaces the first "a" on every line, while s/a/b/g replaces every "a" on every line. Unlike tr (char-by-char), sed matches full regex patterns.'
  },
  {
    id: 'ch03-7', ch: 'ch03', ref: 'Ex. 3.34 & 3.38', tier: 3, type: 'paper', bigReview: false,
    prompt: 'On paper: Write two sed commands: (a) replace every vowel (upper or lower) with y; (b) replace every word containing the letter "o" with <censored>.',
    hint: 'Use character classes [aeiouAEIOU] and [a-zA-Z]*o[a-zA-Z]* with s/.../.../g.',
    modelAnswer: '(a) sed \'s/[aeiouAEIOU]/y/g\'\n(b) sed \'s/[a-zA-Z]*o[a-zA-Z]*/<censored>/g\'',
    why: 'Always wrap sed scripts in single quotes so Bash ignores brackets and < >. [a-zA-Z]*o[a-zA-Z]* matches any whole alphabetic word containing at least one "o".'
  },

  // ==================== CH04: BUILDING CLI TOOLS ====================
  {
    id: 'ch04-1', ch: 'ch04', ref: 'Ex. 4.15–4.16', tier: 1, type: 'mc', bigReview: true,
    prompt: 'You run python broken.py > output.txt, where broken.py prints "Start", then triggers a KeyError. Where does the KeyError traceback go?',
    options: [
      'Into output.txt right after "Start".',
      'To sys.stderr (printed to your terminal), while ONLY "Start" (sys.stdout) goes into output.txt!',
      'Nowhere — redirecting > silences all Python errors.',
      'Into a file named stderr.txt automatically.'
    ],
    answer: 1,
    why: 'Keeping stdout (normal output) and stderr (diagnostics/errors) separate is why you can safely redirect or pipe a program’s results without error messages corrupting your data!'
  },
  {
    id: 'ch04-2', ch: 'ch04', ref: 'Ex. 4.10–4.13', tier: 2, type: 'mc', bigReview: false,
    prompt: 'What happens when you pipe a 5-line file into a Python script that calls x = input() just once?',
    options: [
      'x receives all 5 lines as one big string.',
      'input() reads ONLY the FIRST line from sys.stdin (stripping its newline); calling input() again reads the next line.',
      'Python crashes because input() only works with a keyboard.',
      'input() reads from sys.argv[1].'
    ],
    answer: 1,
    why: 'Just as print() writes to sys.stdout, input() reads ONE line at a time from sys.stdin. When nothing is piped in, it waits interactively for keyboard input.'
  },
  {
    id: 'ch04-3', ch: 'ch04', ref: 'Ex. 4.19–4.21', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Compare len(sys.argv) for these two commands:',
    code: 'A) $ python app.py these are some args\nB) $ python app.py "these are some args"',
    options: [
      'A has length 4; B has length 1.',
      'A has length 5 (script name + 4 words); B has length 2 (script name + 1 quoted string)!',
      'Both have length 5 because Python splits strings on spaces.',
      'A has length 6 (including "python"); B has length 3.'
    ],
    answer: 1,
    why: 'sys.argv[0] is ALWAYS the script name ("app.py"), NOT "python"! Quotes prevent Bash from splitting the argument on spaces, so B has len(sys.argv) == 2.'
  },
  {
    id: 'ch04-4', ch: 'ch04', ref: 'Ex. 4.26–4.29', tier: 1, type: 'mc', bigReview: true,
    prompt: 'WHY use argparse instead of parsing sys.argv manually, and how does parser.parse_args() know where the CLI arguments come from?',
    options: [
      'argparse automatically validates argument counts, casts types (e.g. type=int), supports flags, and generates --help; parse_args() implicitly defaults to reading sys.argv[1:].',
      'argparse is required because sys.argv only holds integers.',
      'argparse automatically reads piped sys.stdin whenever no argument is passed.',
      'argparse makes Python scripts executable without python.'
    ],
    answer: 0,
    why: 'Manual sys.argv parsing gets fragile fast with optional flags and types. Note also Ex. 4.28: argparse parses CLI arguments (sys.argv), NOT piped stdin—unless you explicitly wire nargs="?" with default=sys.stdin!'
  },
  {
    id: 'ch04-5', ch: 'ch04', ref: 'Ex. 4.30–4.31', tier: 1, type: 'mc', bigReview: false,
    prompt: 'What do the Python interpreter flags python -c and python -i do?',
    options: [
      '-c compiles to C; -i installs packages.',
      '-c runs a Python code string directly on the command line; -i enters interactive mode AFTER running a script so you can inspect its global variables.',
      '-c counts lines; -i ignores syntax errors.',
      '-c checks PEP8 style; -i imports sys automatically.'
    ],
    answer: 1,
    why: 'python -c \'print(123*213)\' is great for quick one-liners; python -i script.py drops you into the REPL with all globals intact for debugging.'
  },
  {
    id: 'ch04-6', ch: 'ch04', ref: 'quiz5.py & quizchecker.py', tier: 2, type: 'mc', bigReview: false,
    prompt: 'In Matthijs’s quizchecker.py, what does this argparse line accomplish?',
    code: 'argparser.add_argument("markdown", nargs="?", type=argparse.FileType("r"), default=sys.stdin)',
    options: [
      'Requires at least 2 markdown filenames.',
      'Makes the filename optional (nargs="?"); if given, argparse opens it for reading; if omitted, args.markdown defaults to sys.stdin so piping works automatically!',
      'Reads the markdown file as a boolean flag.',
      'Writes output to a file named markdown.'
    ],
    answer: 1,
    why: 'This is the cleanest Unix-style Python pattern: args.markdown.read() works identically whether the user passed a filename OR piped text into stdin!'
  },
  {
    id: 'ch04-7', ch: 'ch04', ref: 'Ex. 4.25 & quiz5.py', tier: 3, type: 'paper', bigReview: true,
    prompt: 'On paper: Write a small Python CLI script (using either sys.argv OR argparse) that accepts a text file as an optional argument, or reads from sys.stdin if no file is given, and prints the most common character (using collections.Counter).',
    hint: 'Counter(text).most_common(1)[0] gives (char, count). Handle len(sys.argv) > 1 vs sys.stdin.read(), or argparse with nargs="?" and FileType("r").',
    modelAnswer: 'import sys\nfrom collections import Counter\n\nif len(sys.argv) > 1:\n    with open(sys.argv[1]) as f:\n        text = f.read()\nelse:\n    text = sys.stdin.read()\n\nchar, count = Counter(text).most_common(1)[0]\nprint(char)',
    why: 'This matches Matthijs’s quiz5.py! It supports all 4 Unix input modes: filename argument, piping (cat f | ...), redirection (< f), and interactive Ctrl+D.'
  },

  // ==================== CH05: GLOBAL COMMANDS, PATH & VENV ====================
  {
    id: 'ch05-1', ch: 'ch05', ref: 'Ex. 5.6–5.22', tier: 1, type: 'mc', bigReview: true,
    prompt: 'What are the THREE manual ingredients required to run your Python script globally from any folder simply as my_tool (no "python", no "./")?',
    options: [
      'Rename to .exe, put in /home, and import os.',
      '1) Add shebang #!/usr/bin/env python on line 1; 2) mark executable with chmod +x; 3) place it in a folder listed on $PATH (e.g. ~/.local/bin).',
      'Install pipx, run sudo python, and delete ~/.bashrc.',
      'Only chmod +x is needed; Bash always searches every folder on disk.'
    ],
    answer: 1,
    why: 'Each ingredient solves one distinct error: $PATH lets Bash find the name without a slash; chmod +x gives permission to execute; the shebang (#!) tells Bash to run Python instead of trying to execute Python code as Bash commands!'
  },
  {
    id: 'ch05-2', ch: 'ch05', ref: 'Ex. 5.14–5.16', tier: 2, type: 'mc', bigReview: true,
    prompt: 'In Bash, you run greeting="Hello". What do echo "$greeting" and echo \'$greeting\' print respectively (and why does greeting = "Hello" fail)?',
    options: [
      'Both print Hello; spaces around = are optional in Bash.',
      'Double quotes expand the variable (prints Hello); single quotes are strictly literal (prints $greeting). Spaces around = fail because Bash thinks greeting is a command name!',
      'Single quotes expand variables; double quotes are literal.',
      'Both print $greeting unless you use print().'
    ],
    answer: 1,
    why: 'Unlike Python where \' and " are interchangeable, Bash treats single quotes as strictly literal and double quotes as variable-expanding. And Bash assignments NEVER allow spaces around =.'
  },
  {
    id: 'ch05-3', ch: 'ch05', ref: 'Ex. 5.26–5.29', tier: 1, type: 'mc', bigReview: true,
    prompt: 'WHY do virtual environments (venv) exist, and how does activating one change $PATH?',
    options: [
      'To isolate project dependencies/Python versions so projects do not conflict; activating prepends the venv’s bin/ directory to the FRONT of $PATH.',
      'To make Python run faster; activating appends bin/ to the END of $PATH.',
      'To encrypt source code; activating replaces ~/.bashrc.',
      'To allow running Python without a shebang.'
    ],
    answer: 0,
    why: 'Bash searches $PATH left-to-right and stops at the first match—so the venv’s bin/ MUST be at the FRONT of $PATH in order for `which python` to pick the venv’s interpreter over the system Python.'
  },
  {
    id: 'ch05-4', ch: 'ch05', ref: 'Ex. 5.31–5.33', tier: 2, type: 'mc', bigReview: false,
    prompt: 'What is the trade-off between #!/usr/bin/env python and #!/home/you/myvenv/bin/python?',
    options: [
      '#!/usr/bin/env python is portable and uses whichever environment is currently active (fails if a required library isn’t in that active env); hardcoding the venv path always finds the right libraries on YOUR machine, but breaks if shared with someone whose venv path differs.',
      'Hardcoding the venv path is always better and works on every computer.',
      '#!/usr/bin/env python only works on Windows.',
      'They behave identically in all circumstances.'
    ],
    answer: 0,
    why: 'This exact portability vs. dependency-pinning dilemma is WHY Chapter 6 introduces pipx and pyproject.toml—pipx automatically creates an isolated venv AND writes the machine-specific shebang on installation!'
  },
  {
    id: 'ch05-5', ch: 'ch05', ref: 'Ex. 5.6 & 5.11', tier: 2, type: 'mc', bigReview: false,
    prompt: 'You are inside folder/ and have an executable script my_tool with a valid shebang, but folder/ is NOT on $PATH. Why does ./my_tool work while bare my_tool fails?',
    options: [
      'Bare commands without a slash (/) are ONLY looked up in $PATH directories; including a slash (like ./my_tool) explicitly tells Bash to execute that specific path.',
      'Bash requires a dot before every Python script.',
      './ automatically runs chmod +x.',
      'my_tool fails only because it is missing the .py extension.'
    ],
    answer: 0,
    why: 'Security & clarity: Bash never executes files in the current directory unless you explicitly include a slash (./script) or add the directory to $PATH. And the .py extension is NOT required once you have a shebang!'
  },
  {
    id: 'ch05-6', ch: 'ch05', ref: 'Ex. 5.21', tier: 1, type: 'mc', bigReview: false,
    prompt: 'Why did PATH="$PATH:$HOME/.local/bin" disappear after you closed and reopened your terminal, and how do you make it persistent?',
    options: [
      'Shell variables live only in that terminal session’s memory; add the line to ~/.bashrc (which runs on every shell startup).',
      'You forgot to run chmod +x on $PATH.',
      'You should have used single quotes \'$PATH:$HOME/.local/bin\'.',
      'PATH can never be modified by normal users.'
    ],
    answer: 0,
    why: '~/.bashrc executes automatically whenever a new Bash shell starts. Also notice we use $HOME (not ~) inside double quotes because ~ does not expand inside quotes or after a colon!'
  },
  {
    id: 'ch05-7', ch: 'ch05', ref: 'Ex. 5.25–5.30', tier: 3, type: 'paper', bigReview: false,
    prompt: 'On paper: Explain step-by-step what happens under the hood when you run source myvenv/bin/activate (and then deactivate), and how you could verify in Bash and in Python which interpreter is active.',
    hint: 'Backup old PATH, prepend venv/bin, restore on deactivate; which python and sys.executable.',
    modelAnswer: '1. activate saves a backup of the original $PATH, then prepends myvenv/bin to the FRONT of $PATH (and defines a deactivate function that restores the backup).\n2. Verify in Bash: `which python` (or `echo $PATH`).\n3. Verify in Python: `import sys; print(sys.executable)`.',
    why: 'Virtual environments are not magic—they are just a directory (bin/ + lib/) plus a tiny shell script that temporarily puts bin/ at the front of $PATH.'
  },

  // ==================== CH06: PACKAGING & MODULES ====================
  {
    id: 'ch06-1', ch: 'ch06', ref: 'Ex. 6.4–6.9 & 6.35', tier: 1, type: 'mc', bigReview: true,
    prompt: 'WHY would you use pipx instead of pip for a CLI app like cowsay, and why should you NOT use pipx for a library you want to import in your own code?',
    options: [
      'pipx installs a CLI app into its OWN isolated venv and places an executable shim on $PATH (preventing dependency clashes), which means other venvs CANNOT import it—use pip inside your project’s venv for importable libraries!',
      'pipx is only for Windows; pip is only for Linux.',
      'pip cannot install packages from GitHub, whereas pipx can.',
      'pipx installs libraries globally so every Python script can import them.'
    ],
    answer: 0,
    why: 'Crystal-clear rule: pip = libraries you `import` in your active venv; pipx = standalone CLI commands you run in Bash from anywhere.'
  },
  {
    id: 'ch06-2', ch: 'ch06', ref: 'Ex. 6.20–6.23', tier: 2, type: 'mc', bigReview: true,
    prompt: 'You run pipx install ~/myproject, then edit ~/myproject/tool.py, and run tool in Bash—nothing changed! WHY, and what flag fixes this during development?',
    options: [
      'You must reboot your laptop after editing Python files.',
      'Normal install COPIES your .py files into the venv’s lib/ folder, so editing the original source has no effect until you reinstall — OR install in editable mode with `-e` (`pipx install -e ~/myproject`), which links live source files!',
      'You forgot to put tool.py on PyPI.',
      'Bash caches Python bytecode forever until you edit ~/.bashrc.'
    ],
    answer: 1,
    why: 'Understanding copy vs. editable (-e) link saves hours of debugging! Never edit files directly inside the venv’s lib/ directory—edit your source folder with an editable install.'
  },
  {
    id: 'ch06-3', ch: 'ch06', ref: 'Ex. 6.9 & 6.30', tier: 1, type: 'mc', bigReview: false,
    prompt: 'What is the role of pyproject.toml in a Python project, and what does its [project.scripts] section specify?',
    options: [
      'It tells pip/pipx the build backend (e.g. setuptools), dependencies, and metadata; [project.scripts] maps CLI command names to the Python module:function entry points to install on $PATH.',
      'It stores all Python source code in one compressed file.',
      'It replaces Python’s import statement.',
      'It is only used by GitHub to render README files.'
    ],
    answer: 0,
    why: 'pyproject.toml is the modern blueprint that lets pip/pipx install from PyPI, a git URL (git+https://...), or a local folder—automating Ch. 5 completely.'
  },
  {
    id: 'ch06-4', ch: 'ch06', ref: 'Ex. 6.34', tier: 2, type: 'mc', bigReview: true,
    prompt: 'You import your own package (import mytool) into a new script, and suddenly your entire CLI program executes! What did you forget?',
    options: [
      'You forgot to add #!/usr/bin/env python.',
      'You forgot to wrap the CLI startup code under `if __name__ == "__main__":`!',
      'You forgot to pass -e to pip.',
      'You forgot to create a virtual environment.'
    ],
    answer: 1,
    why: 'When a file is run directly, Python sets __name__ to "__main__". When it is imported as a module, __name__ is the module name ("mytool"), so code inside `if __name__ == "__main__":` is skipped!'
  },
  {
    id: 'ch06-5', ch: 'ch06', ref: 'Ex. 6.38–6.39', tier: 2, type: 'mc', bigReview: false,
    prompt: 'In a multi-file package like cowsay, how can a function defined inside cowsay/main.py be accessed directly as cowsay.get_output_string?',
    options: [
      'Python automatically exposes every function from every file at the top level.',
      'The package’s special `__init__.py` file imports/exposes selected functions as top-level attributes of the package.',
      'Only functions listed in pyproject.toml can be imported.',
      'By renaming main.py to __main__.py.'
    ],
    answer: 1,
    why: '__init__.py controls what becomes visible on the top-level package namespace when someone runs `import cowsay`.'
  },
  {
    id: 'ch06-6', ch: 'ch06', ref: 'Ex. 6.11–6.12', tier: 1, type: 'mc', bigReview: false,
    prompt: 'What are the three main sources pip/pipx can install a package from (and what syntax installs directly from GitHub)?',
    options: [
      'PyPI (name), a Git repo (`git+https://...`), or a local directory path (`/path/to/pkg`).',
      'Only PyPI and .zip files.',
      'Only GitHub and ~/.local/bin.',
      'Only local directories unless you pay for PyPI.'
    ],
    answer: 0,
    why: 'Remember `pipx install git+https://github.com/LeidenNLP/vocex`! And be careful with PyPI: anyone can publish there, so verify package names.'
  },
  {
    id: 'ch06-7', ch: 'ch06', ref: 'Ex. 6.33–6.35', tier: 3, type: 'paper', bigReview: false,
    prompt: 'On paper: Sketch the minimal structure of a reusable Python file `vocex.py` that BOTH lets other scripts do `from vocex import extract_vocabulary` AND runs cleanly as a CLI tool via `main()` without executing the CLI on import.',
    hint: 'Define extract_vocabulary(text), define main(), and guard main() with __name__.',
    modelAnswer: 'import sys\n\ndef extract_vocabulary(text):\n    return set(text.lower().split())\n\ndef main():\n    text = sys.stdin.read()\n    for word in sorted(extract_vocabulary(text)):\n        print(word)\n\nif __name__ == "__main__":\n    main()',
    why: 'Separating pure logic (extract_vocabulary) from CLI I/O (main) and guarding with `if __name__ == "__main__":` is the gold-standard reusable module pattern.'
  },

  // ==================== CH07: EXECUTION & VARIABLE SCOPE ====================
  {
    id: 'ch07-1', ch: 'ch07', ref: 'Ex. 7.7–7.8', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Consider uncommenting Line A vs. Line B below. Which one works and WHY?',
    code: 'def print_sum(a, b):\n    print(add_numbers(a, b))\n\n# print_sum(1, 3)   # Line A\n\ndef add_numbers(a, b):\n    return a + b\n\n# print_sum(1, 3)   # Line B',
    options: [
      'Both work because Python scans the whole file for defs before running.',
      'Neither works because add_numbers is defined below print_sum.',
      'Line A crashes (NameError), Line B works! Because `def print_sum` creates a function object without running its body—add_numbers only needs to exist when print_sum is CALLED.',
      'Line A works, Line B crashes because add_numbers overwrites print_sum.'
    ],
    answer: 2,
    why: 'Python interprets strictly top-to-bottom. Encountering `def` builds a function object in memory; its body is only executed when called. At Line A, add_numbers does not exist yet; by Line B, it does!'
  },
  {
    id: 'ch07-2', ch: 'ch07', ref: 'Ex. 7.16–7.18', tier: 1, type: 'mc', bigReview: true,
    prompt: 'Which Python blocks create a new local scope (encapsulating variables assigned inside them)?',
    options: [
      'def, if, and for all create local scopes.',
      'def creates a local scope; if and for do NOT (variables assigned inside if/for remain accessible afterward if that branch ran)!',
      'Only if-clauses create a local scope.',
      'Nothing in Python creates a local scope unless you use the local keyword.'
    ],
    answer: 1,
    why: 'Remember Ex. 7.16–7.18: `if 1+1 == 2: x = "test"` leaves `x` defined outside the `if`. (`if 1+1 == 3: z = "bla"` fails outside ONLY because the body never executed, not because of scope!)'
  },
  {
    id: 'ch07-3', ch: 'ch07', ref: 'Ex. 7.26–7.27', tier: 2, type: 'mc', bigReview: true,
    prompt: 'What happens when you run this code (and WHY)?',
    code: 'b = 10\ndef bad_function():\n    b += 3\n    print(b)\nbad_function()',
    options: [
      'Prints 13 and updates global b to 13.',
      'Prints 13 and leaves global b as 10.',
      'Crashes with UnboundLocalError! Because `b += 3` assigns to `b`, Python marks `b` strictly LOCAL for the entire function, so reading `b` before assignment fails.',
      'Prints 10 because global variables are read-only.'
    ],
    answer: 2,
    why: 'The All-or-Nothing rule! A variable inside a function is NEVER global on one line and local on another. Because `b += 3` is `b = b + 3`, Python treats `b` as local everywhere inside `bad_function` unless you write `global b`.'
  },
  {
    id: 'ch07-4', ch: 'ch07', ref: 'Ex. 7.31', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Trace the classic workbook "donky / chonky" lexical scope puzzle! What does print(main_function()) output?',
    code: 'x = "global x"\ndef main_function():\n    z = "outer z"\n    def donky():\n        def inner(y):\n            return x, y, z\n        z = "donky z"\n        return inner\n    def chonky():\n        x = "chonky x"\n        f = donky()\n        return f("y arg")\n    return chonky()\nprint(main_function())',
    options: [
      '(\'chonky x\', \'y arg\', \'donky z\')',
      '(\'global x\', \'y arg\', \'donky z\')',
      '(\'global x\', \'y arg\', \'outer z\')',
      'UnboundLocalError on z'
    ],
    answer: 1,
    why: 'Python uses LEXICAL (static) scope: LEGB searches where `inner` was DEFINED (`donky` → `main_function` → global), NEVER where it was CALLED (`chonky`)! So `x` comes from global ("global x"), `z` comes from enclosing `donky` ("donky z"), and `y` is its parameter ("y arg").'
  },
  {
    id: 'ch07-5', ch: 'ch07', ref: 'Ex. 7.4–7.5', tier: 1, type: 'mc', bigReview: false,
    prompt: 'Why can printed output sometimes appear AFTER an error traceback in your terminal, and how does flush=True fix it?',
    options: [
      'Python executes errors before print statements.',
      'stdout (print) and stderr (errors) are two separate buffered streams that flush independently; flush=True forces stdout to flush immediately before the next line runs.',
      'flush=True clears all local variables.',
      'flush=True redirects errors into stdout.'
    ],
    answer: 1,
    why: 'Buffering batches text for speed, so buffered stdout can lag behind stderr unless you explicitly flush it.'
  },
  {
    id: 'ch07-6', ch: 'ch07', ref: 'Ex. 7.29', tier: 3, type: 'paper', bigReview: false,
    prompt: 'On paper: Trace the EXACT 7 lines printed by this script (workbook Ex. 7.29):',
    code: 'x = 6\nprint(x)\ndef first(x): print(x)\ndef second(): print(x)\ndef third(y):\n    x = y - 3\n    print(x)\nprint(x)\nfirst(3)\nprint(x)\nsecond()\nprint(x)\nthird(x)\nprint(x)',
    hint: 'Global x is NEVER reassigned. Check what each function prints locally vs globally.',
    modelAnswer: '6\n6\n3\n6\n6\n6\n3\n6   (actually 8 lines! Count each print: 6, 6, 3, 6, 6, 6, 3, 6)',
    why: 'first(3) has local parameter x=3; second() reads global x=6; third(6) creates local x=3 without touching global x! Notice how none of them change global x.'
  },
  {
    id: 'ch07-7', ch: 'ch07', ref: 'Ex. 7.25', tier: 3, type: 'paper', bigReview: false,
    prompt: 'On paper: Explain WHY `students = [name.capitalize() for name in students]` inside `print_students(students)` does NOT modify the caller’s list, whereas `students[1] = "elisabeth"` DOES modify it.',
    hint: 'Rebinding a local variable vs mutating an existing list object in place.',
    modelAnswer: 'Reassigning `students = [...]` creates a BRAND-NEW list and rebinds the local parameter name `students` to it (leaving the caller’s list untouched).\nIndexing `students[1] = "elisabeth"` mutates the EXISTING list object in-place without rebinding the variable.',
    why: 'Distinguishing variable rebinding (=) from in-place object mutation (list[i]=..., .append()) is essential for tracing Python on paper!'
  },

  // ==================== CH08: PARAMETER DEFAULTS ====================
  {
    id: 'ch08-1', ch: 'ch08', ref: 'Ex. 8.7–8.10', tier: 1, type: 'mc', bigReview: true,
    prompt: 'Parameters with defaults must come AFTER non-default parameters in `def f(a, b, c=1):`. Why is `f(c=5, a=2, b=3)` still completely valid?',
    options: [
      'Default values are a property of function DEFINITIONS; keyword arguments are a property of function CALLS — when calling with explicit names, order doesn’t matter!',
      'Because Python ignores the default rule whenever c is an integer.',
      'Actually f(c=5, a=2, b=3) raises a SyntaxError.',
      'Because keyword arguments permanently reorder the function’s parameters.'
    ],
    answer: 0,
    why: 'Superficial syntax similarity (`x=val`) hides two completely different concepts: default parameter values in `def` vs. keyword arguments in a call.'
  },
  {
    id: 'ch08-2', ch: 'ch08', ref: 'Ex. 8.11', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Predict the EXACT output of these 4 lines (the #1 Python exam classic!):',
    code: 'def append_to_list(el, l=[]):\n    l.append(el)\n    return l\n\nprint(append_to_list("cat", ["dog"]))\nprint(append_to_list("cat"))\nprint(append_to_list("cat", ["mouse"]))\nprint(append_to_list("cat"))',
    options: [
      '["dog", "cat"], ["cat"], ["mouse", "cat"], ["cat"]',
      '["dog", "cat"], ["cat"], ["mouse", "cat"], ["cat", "cat"]',
      '["cat"], ["cat"], ["cat"], ["cat"]',
      'TypeError: list is not hashable'
    ],
    answer: 1,
    why: 'Defaults are evaluated ONCE when `def` executes and stored on the function object in `append_to_list.__defaults__`! Calls 2 and 4 reuse and mutate the EXACT same list object.'
  },
  {
    id: 'ch08-3', ch: 'ch08', ref: 'Ex. 8.12', tier: 1, type: 'mc', bigReview: true,
    prompt: 'How do you properly fix the mutable default bug in `def append_to_list(el, l=[]):`?',
    options: [
      'Use `l=()` instead and call `l.append(el)`.',
      'Use an immutable sentinel default `l=None`, then inside the body write `if l is None: l = []`.',
      'Put `global l` at the top of the function.',
      'Call `append_to_list.__defaults__ = ([],)` before every call.'
    ],
    answer: 1,
    why: 'Setting `l=None` stores immutable `None` in `__defaults__`. Each call where `l is None` creates a brand-new fresh `[]` inside the function body.'
  },
  {
    id: 'ch08-4', ch: 'ch08', ref: 'Ex. 8.14', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Why is the docstring of this function a LIE?',
    code: 'import datetime\ndef print_the_time(t=datetime.datetime.now()):\n    """Prints t, or the current time if no argument is given."""\n    print(t)',
    options: [
      'datetime.now() cannot be printed.',
      'datetime.datetime.now() is evaluated ONCE when `def` runs, so every future call without an argument prints the FROZEN time when the function was defined!',
      't is a keyword argument so it cannot have a default.',
      'It actually works fine and prints the current time each call.'
    ],
    answer: 1,
    why: 'Exact same root cause as `l=[]`! Any default expression is evaluated once at `def` time. Fix: `def print_the_time(t=None): if t is None: t = datetime.datetime.now()`.'
  },
  {
    id: 'ch08-5', ch: 'ch08', ref: 'Ex. 8.17–8.18', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Given `def distance(p1, p2=None, metric="euclidean"):`, what goes wrong if you call `distance([1, 4], "manhattan")`?',
    options: [
      'Nothing — Python knows "manhattan" is a metric string.',
      'Positional arg 2 ("manhattan") gets bound to `p2` instead of `metric`, causing an error when computing distance between a list and a string! You MUST pass `metric="manhattan"` as a keyword arg.',
      'Python ignores p2 because its default is None.',
      'SyntaxError: cannot mix list and string.'
    ],
    answer: 1,
    why: 'Positional arguments fill parameters strictly left-to-right! To skip an optional middle parameter (`p2`), you must pass later arguments by keyword (`metric="manhattan"`).'
  },
  {
    id: 'ch08-6', ch: 'ch08', ref: 'Ex. 8.19', tier: 2, type: 'mc', bigReview: false,
    prompt: 'In Ex. 8.19, both `def find_recipe(kitchen, budget=15):` AND `parser.add_argument("--budget", default=15)` specify 15. How do those two defaults relate?',
    options: [
      'They are linked automatically by Python.',
      'They are completely independent: the argparse default applies when parsing CLI args (so args.budget is always passed!), while the function default applies if another Python script calls `find_recipe("thai")` directly without a budget.',
      'If they match, Python raises a warning.',
      'argparse ignores its own default when the function has one.'
    ],
    answer: 1,
    why: 'When called via CLI, `find_recipe(args.kitchen, args.budget)` always passes a value so the function’s default isn’t used; it still matters if the function is imported and called from Python.'
  },
  {
    id: 'ch08-7', ch: 'ch08', ref: 'Ex. 8.5 & 8.17', tier: 3, type: 'paper', bigReview: false,
    prompt: 'On paper: Write a function `distance(p1, p2=None, metric="euclidean")` for n-dimensional points (lists of numbers). If `p2` is omitted, compute distance from the origin `[0, 0, ...]`. Support `"euclidean"` and `"manhattan"`.',
    hint: 'Use p2 = [0]*len(p1) if p2 is None. Pair coords with zip(p1, p2)!',
    modelAnswer: 'def distance(p1, p2=None, metric="euclidean"):\n    if p2 is None:\n        p2 = [0] * len(p1)\n    if metric == "euclidean":\n        return sum((a - b) ** 2 for a, b in zip(p1, p2)) ** 0.5\n    elif metric == "manhattan":\n        return sum(abs(a - b) for a, b in zip(p1, p2))',
    why: 'Combines safe `None` default handling (Ch. 8), `zip` without indices (Ch. 10), and lazy generator expression inside `sum(...)` (Ch. 14)!'
  },

  // ==================== CH09: TUPLES, HASHABILITY & DICT COMPS ====================
  {
    id: 'ch09-1', ch: 'ch09', ref: 'Ex. 9.3–9.7 & 9.16', tier: 2, type: 'mc', bigReview: true,
    prompt: 'What happens in this code, and what does `1, 2, 3 + 4, 5` evaluate to?',
    code: 'a = 1 + 3,\nb = a / 2',
    options: [
      'b is 2.0 ; and `1, 2, 3 + 4, 5` evaluates to `(1, 2, 3, 4, 5)`.',
      'TypeError! The trailing comma makes `a` a 1-tuple `(4,)`, which cannot be divided by 2. And `1, 2, 3 + 4, 5` evaluates to `(1, 2, 7, 5)` because + binds tighter than comma!',
      'SyntaxError on line 1.',
      'b is `(2.0,)`.'
    ],
    answer: 1,
    why: 'It is the COMMA, not parentheses, that creates a tuple! Accidental trailing commas silently turn numbers into 1-tuples.'
  },
  {
    id: 'ch09-2', ch: 'ch09', ref: 'Ex. 9.9', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Predict the tricky output of this expression (operator precedence!):',
    code: 'True, True, True == (True, True, True)',
    options: [
      'True',
      'False',
      '(True, True, False)',
      '(True, True, True)'
    ],
    answer: 2,
    why: '`==` has HIGHER precedence than the tuple comma! So Python parses it as `True, True, (True == (True, True, True))` → `(True, True, False)`!'
  },
  {
    id: 'ch09-3', ch: 'ch09', ref: 'Ex. 9.11 & 9.15', tier: 1, type: 'mc', bigReview: true,
    prompt: 'WHY are lists unhashable (cannot be dict keys), and can the tuple `t = ([1, 2], "a")` be used as a dictionary key?',
    options: [
      'Dicts find keys via hash codes, and equal objects must have equal hashes; mutating a list changes what it equals, so lists have no hash. `([1, 2], "a")` CANNOT be a dict key because a tuple is hashable ONLY if all its elements are hashable!',
      'Lists are too slow; `([1, 2], "a")` CAN be a dict key because the outer tuple is immutable.',
      'Tuples can never be dict keys in Python.',
      'Only strings and integers can be dict keys.'
    ],
    answer: 0,
    why: 'A tuple’s hash depends on hashing every element inside it. Since `[1, 2]` inside `t` can still be mutated (`t[0].append(3)`), Python rejects `t` as a dict key (`TypeError: unhashable type: list`).'
  },
  {
    id: 'ch09-4', ch: 'ch09', ref: 'Ex. 9.12–9.13', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Compare Snippets A and B. What do their two `print` statements output?',
    code: '# Snippet A               # Snippet B\na = [1, 2]; b = [1, 2]    a = [1, 2]; b = a\nprint(a == b)             print(a == b)\na.append(3)               a.append(3)\nprint(a == b)             print(a == b)',
    options: [
      'A prints True, False ; B prints True, True (because b = a aliases the exact same list object!).',
      'Both print True, False.',
      'Both print True, True.',
      'A prints False, False ; B prints True, True.'
    ],
    answer: 0,
    why: 'In A, `a` and `b` are two distinct list objects with equal contents; mutating `a` breaks equality. In B, `b = a` makes both names point to ONE list object, so mutating `a` mutates `b` too!'
  },
  {
    id: 'ch09-5', ch: 'ch09', ref: 'Ex. 9.8 & 9.23', tier: 2, type: 'mc', bigReview: true,
    prompt: 'What type does `(i**2 for i in range(5))` create, and what does `list(dict([(1, 2), (3, 4)]))` return?',
    options: [
      'A tuple ; `[(1, 2), (3, 4)]`.',
      'A GENERATOR object (not a tuple—use `tuple(...)`!); and `list(dict(...))` returns ONLY the keys `[1, 3]`!',
      'A tuple ; `[1, 2, 3, 4]`.',
      'A SyntaxError ; `{1: 2, 3: 4}`.'
    ],
    answer: 1,
    why: 'Two huge traps in one! Parentheses around a comprehension create a lazy generator (Ch. 14), and iterating/listing a dict always yields ONLY its keys.'
  },
  {
    id: 'ch09-6', ch: 'ch09', ref: 'Ex. 9.20 & 9.22', tier: 2, type: 'mc', bigReview: false,
    prompt: 'When does inverting a dictionary with `{v: k for k, v in d.items()}` fail or lose data?',
    options: [
      'Never — every dictionary has an exact inverse.',
      'It crashes (`TypeError`) if any value `v` is unhashable (like a list), and silently overwrites/loses keys if two keys share the same value `v`!',
      'It only works if all keys are integers.',
      'It reverses the order of characters in every string.'
    ],
    answer: 1,
    why: 'Swapping values into keys requires every value to be hashable (dict key rule) AND unique (otherwise later keys overwrite earlier ones!).'
  },
  {
    id: 'ch09-7', ch: 'ch09', ref: 'Ex. 9.18 & 9.24', tier: 3, type: 'paper', bigReview: true,
    prompt: 'On paper: Write a function `to_proportions(counts)` using a dictionary comprehension that converts a count dict like `{"a": 16, "b": 12, "c": 4}` into relative proportions `{"a": 0.5, "b": 0.375, "c": 0.125}`.',
    hint: 'Compute `total = sum(counts.values())` ONCE outside the comprehension (avoid O(n²) recomputing sum inside!).',
    modelAnswer: 'def to_proportions(counts):\n    total = sum(counts.values())\n    return {k: v / total for k, v in counts.items()}',
    why: 'Notice the Ch. 15 efficiency bonus too: computing `total = sum(counts.values())` ONCE before the comprehension keeps it O(n) instead of O(n²)! And it works on `Counter` objects too.'
  },

  // ==================== CH10: AVOIDING INDICES (ZIP & ENUMERATE) ====================
  {
    id: 'ch10-1', ch: 'ch10', ref: 'Ex. 10.1–10.2', tier: 1, type: 'mc', bigReview: true,
    prompt: 'Beyond cleaner readability, what is the BIG technical reason to write `for x in items:` instead of `for i in range(len(items)): x = items[i]`?',
    options: [
      '`range(len(...))` only works on integers.',
      'Direct iteration works on ANY iterable (sets, dicts, files, generators), whereas `items[i]` crashes on non-indexable iterables!',
      'Indices are deprecated in Python 3.',
      'Direct iteration sorts the items automatically.'
    ],
    answer: 1,
    why: 'If your function avoids unnecessary indexing, callers can pass a list, tuple, set, file, or generator seamlessly—far more reusable!'
  },
  {
    id: 'ch10-2', ch: 'ch10', ref: 'Ex. 10.7–10.9', tier: 1, type: 'mc', bigReview: false,
    prompt: 'What happens if you pass two unequal-length lists to `zip(a, b)`, how do you make it raise an error instead, and can you call `len(zip(a, b))`?',
    options: [
      'zip pads the shorter list with None; `len(zip(...))` returns the longer length.',
      'zip stops at the SHORTEST iterable; pass `strict=True` to raise `ValueError`; NO—zip returns a lazy iterator with no `len()` and no indexing!',
      'zip always raises ValueError on unequal lengths.',
      'zip returns a list of tuples directly.'
    ],
    answer: 1,
    why: 'zip generates pairs lazily on the fly. Wrap in `list(zip(...))` or `dict(zip(...))` if you need to materialize it.'
  },
  {
    id: 'ch10-3', ch: 'ch10', ref: 'Ex. 10.14–10.15', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Given `s = "abcdef"`, which ONE-liner with `zip` produces non-overlapping pairs `[("a", "b"), ("c", "d"), ("e", "f")]`?',
    options: [
      'list(zip(s, s[1:]))',
      'list(zip(s[::2], s[1::2]))',
      'list(zip(s, s[::-1]))',
      'list(zip(s[:-1], s))'
    ],
    answer: 1,
    why: '`s[::2]` is `"ace"` (even indices) and `s[1::2]` is `"bdf"` (odd indices); zipping them yields `[("a","b"), ("c","d"), ("e","f")]`! (`zip(s, s[1:])` gives overlapping bigrams: ab, bc, cd, de, ef.)'
  },
  {
    id: 'ch10-4', ch: 'ch10', ref: 'Ex. 10.16', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Does `list(zip(l1, l2))` produce the same result as a nested loop `for e1 in l1: for e2 in l2: res.append((e1, e2))`?',
    options: [
      'Yes, whenever l1 and l2 have the same length.',
      'NO! `zip` pairs items in lockstep (length n: `(l1[0], l2[0]), (l1[1], l2[1]), ...`), while nested loops produce ALL combinations (Cartesian product, length n × n)!',
      'No, nested loops only work on strings.',
      'Yes, except zip reverses the pairs.'
    ],
    answer: 1,
    why: 'For `l1 = [1, 2]` and `l2 = ["a", "b"]`: `zip` gives `[(1,"a"), (2,"b")]` (2 pairs), while nested loops give 4 pairs!'
  },
  {
    id: 'ch10-5', ch: 'ch10', ref: 'Ex. 10.20–10.21', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Predict the output of these two loops on `d = {"a": 1, "b": 2}`:',
    code: 'for x, y in enumerate(d):         print(x, y)\nfor x, y in enumerate(d.items()): print(x, y)',
    options: [
      'Both print `a 1` and `b 2`.',
      'Loop 1 prints `0 a`, `1 b` (count + key); Loop 2 prints `0 ("a", 1)`, `1 ("b", 2)` (count + key-value tuple)!',
      'Loop 1 crashes with ValueError.',
      'Loop 1 prints `0 1`, `1 2`; Loop 2 prints `a 1`, `b 2`.'
    ],
    answer: 1,
    why: 'enumerate ALWAYS yields `(0, item0), (1, item1), ...`. Iterating over `d` yields keys; iterating over `d.items()` yields `(key, value)` pairs!'
  },
  {
    id: 'ch10-6', ch: 'ch10', ref: 'Ex. 10.22–10.23', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Which of these expressions raises a `TypeError`?',
    code: 'A) list(enumerate(range(5)))\nB) list(zip(range(5)))\nC) enumerate(10)\nD) list(zip(range(5), range(10)))',
    options: [
      'Only B (zip needs at least 2 arguments).',
      'Only C (`10` is an int, not iterable!).',
      'Both B and C.',
      'Only D (unequal lengths).'
    ],
    answer: 1,
    why: 'C crashes (`int` object is not iterable)! B is totally valid (`[(0,), (1,), (2,), (3,), (4,)]` — 1-tuples!), and D stops at 5.'
  },
  {
    id: 'ch10-7', ch: 'ch10', ref: 'Ex. 10.24 & 13.26', tier: 3, type: 'paper', bigReview: false,
    prompt: 'On paper: (a) Given a list `tokens`, write a 1-liner with `zip` to get all trigrams (3-tuples of consecutive words). (b) Given `spans = [(0, 3), (5, 8), (10, 12)]`, explain what `starts, ends = zip(*spans)` produces and what the `*` does.',
    hint: 'Offset slices by +1 and +2 for trigrams; `*` unpacks the list of pairs into separate positional arguments to zip.',
    modelAnswer: '(a) trigrams = list(zip(tokens, tokens[1:], tokens[2:]))\n(b) `*spans` unpacks `spans` as 3 separate arguments: `zip((0,3), (5,8), (10,12))`, which "unzips" them into `starts = (0, 5, 10)` and `ends = (3, 8, 12)`.',
    why: 'Unpacking with `*` + `zip` is a classic Python idiom Matthijs highlighted in Ch. 13.25–13.26 (`bracketize_matches`).'
  },

  // ==================== CH11: SORTING ====================
  {
    id: 'ch11-1', ch: 'ch11', ref: 'Ex. 11.4–11.6', tier: 1, type: 'mc', bigReview: true,
    prompt: 'What goes wrong in BOTH of these snippets?',
    code: '# Snippet 1                     # Snippet 2\na = [3, 1, 2]                   b = [3, 1, 2]\nsorted(a)                       b = b.sort()\nprint(a)                        print(b)',
    options: [
      'Snippet 1 prints `[3, 1, 2]` (sorted returns a new list that wasn’t saved); Snippet 2 prints `None` (.sort() mutates in-place and returns None)!',
      'Snippet 1 crashes; Snippet 2 prints `[1, 2, 3]`.',
      'Both print `[1, 2, 3]`.',
      'Snippet 1 prints `None`; Snippet 2 prints `[3, 1, 2]`.'
    ],
    answer: 0,
    why: 'Memorize this contrast: `sorted(iterable)` = works on ANY iterable, returns a NEW list. `list.sort()` = list-only, mutates in-place, returns `None`.'
  },
  {
    id: 'ch11-2', ch: 'ch11', ref: 'Ex. 11.10, 11.14, 11.21', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Why do you write `key=str.upper` (no parentheses) or `key=lambda x: x.upper()` (with parentheses), and NOT `key=str.upper()` or `key=upper`?',
    options: [
      '`key=` expects a CALLABLE function object itself, not its return value! `str.upper` is the function object; `lambda x: x.upper()` creates a function whose body calls `.upper()` on each `x`; bare `upper` raises NameError.',
      'Parentheses are always optional inside `sorted()`.',
      '`str.upper()` returns a faster function object.',
      '`lambda` can only be used with numbers.'
    ],
    answer: 0,
    why: 'Same reason we write `key=len`, not `key=len()`! You are handing Python the recipe (function object) to apply to each element during sorting.'
  },
  {
    id: 'ch11-3', ch: 'ch11', ref: 'Ex. 11.15–11.16 & 11.20', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Predict the output of ALL THREE calls (watch ASCII case and stability!):',
    code: '1) sorted(["Alf", "alf", "beth", "Sue", "Beth", "sue"])\n2) sorted(["DEF", "abc", "ABC", "def"], key=str.lower)\n3) sorted([6, 4, 2, 1], key=lambda x: 873)',
    options: [
      '1) ["Alf","alf","Beth","beth","Sue","sue"]; 2) ["ABC","abc","DEF","def"]; 3) [1,2,4,6]',
      '1) ["Alf","Beth","Sue","alf","beth","sue"] (all uppercase < lowercase!); 2) ["abc","ABC","DEF","def"] (preserves original strings & tie order!); 3) [6,4,2,1] (all keys tie at 873, stable sort keeps original order!).',
      '1) crashes; 2) ["abc","abc","def","def"]; 3) [873,873,873,873]',
      '2) lowercases all strings in the returned list.'
    ],
    answer: 1,
    why: 'Three key facts: (1) ASCII sorts A–Z before a–z; (2) `key=` NEVER alters the returned elements; (3) Python’s sort is STABLE—equal keys keep their original relative order!'
  },
  {
    id: 'ch11-4', ch: 'ch11', ref: 'Ex. 11.20 #7 & 11.22', tier: 2, type: 'mc', bigReview: false,
    prompt: 'What does `sorted(scores, key=lambda x: scores[x])` return for `scores = {"John": 123, "Sue": 82, "Alf": 921}`?',
    options: [
      '[82, 123, 921]',
      '["Sue", "John", "Alf"] — the dictionary KEYS sorted by their score values (lowest to highest)!',
      '[("Sue", 82), ("John", 123), ("Alf", 921)]',
      '{"Sue": 82, "John": 123, "Alf": 921}'
    ],
    answer: 1,
    why: 'Iterating over `scores` gives its keys ("John", "Sue", "Alf"). The key function looks up `scores[x]` to rank them, and `sorted` returns a list of the original keys!'
  },
  {
    id: 'ch11-5', ch: 'ch11', ref: 'Ex. 11.24', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Why does `sorted(["abc", "cab"], lambda x: x[1])` raise a `TypeError`?',
    options: [
      'Strings cannot be indexed inside a lambda.',
      '`key` is a KEYWORD-ONLY parameter (indicated by `*` in `sorted(iterable, /, *, key=None, reverse=False)`) — you MUST write `key=lambda x: x[1]`!',
      'sorted only accepts `def` functions, not lambdas.',
      'You must pass `reverse=False` whenever you pass a key.'
    ],
    answer: 1,
    why: 'Enforcing `key=` as keyword-only prevents users from accidentally calling `sorted(a, b)` thinking it means `sorted([a, b])`.'
  },
  {
    id: 'ch11-6', ch: 'ch11', ref: 'Ex. 11.25–11.26', tier: 2, type: 'mc', bigReview: false,
    prompt: 'If `key=` needs a function object (not a call), why is `sorted(tuples, key=operator.itemgetter(3, 1))` valid even though `itemgetter(3, 1)` HAS parentheses?',
    options: [
      '`operator.itemgetter(3, 1)` is a factory that RETURNS a new callable object (which extracts `(x[3], x[1])` from each item)!',
      'Because `operator` bypasses Python’s normal call rules.',
      'Actually it is a bug; it should be `key=operator.itemgetter`.',
      'It sorts the numbers 3 and 1 first.'
    ],
    answer: 0,
    why: 'Calling `itemgetter(3, 1)` constructs and returns a callable object — just like calling `donky()` returned the function `inner` in Ch. 7!'
  },
  {
    id: 'ch11-7', ch: 'ch11', ref: 'Ex. 11.27 & 11.29', tier: 3, type: 'paper', bigReview: true,
    prompt: 'On paper: Given a list `words`, write code using `sorted` and a `lambda` returning a tuple to sort `words` FIRST alphabetically by their initial letter (case-insensitive), and WITHIN each initial letter by word length (shortest first).',
    hint: 'Return a 2-tuple from the key function: `(w[0].lower(), len(w))`.',
    modelAnswer: 'result = sorted(words, key=lambda w: (w[0].lower(), len(w)))',
    why: 'Python compares tuples left-to-right! Returning a tuple from `key=` gives clean multi-criteria sorting with automatic tie-breaking in a single pass.'
  },

  // ==================== CH12: REGEX PART 1 ====================
  {
    id: 'ch12-1', ch: 'ch12', ref: 'Ex. 12.15–12.19', tier: 1, type: 'mc', bigReview: true,
    prompt: 'WHY does `re.findall(\'\\ban?\\b\', text)` fail to match "a" and "an", while `re.findall(r\'\\ban?\\b\', text)` succeeds?',
    options: [
      'Python parses string literals FIRST, turning `\\b` into a backspace control character before `re` ever sees it! Raw strings (`r\'...\'`) pass `\\b` untouched to `re` as a word boundary.',
      'Raw strings automatically enable case-insensitive matching.',
      '`\\b` only exists inside raw strings in Python.',
      'Single quotes cannot contain backslashes.'
    ],
    answer: 0,
    why: 'Always remember the TWO-STEP pipeline: (1) Python parses your string literal → (2) `re` parses the resulting string as a regex. Always use `r\'...\'` (or `fr\'...\'`)!'
  },
  {
    id: 'ch12-2', ch: 'ch12', ref: 'Ex. 12.22 & 12.32', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Predict `len(\'ta\\ta\')`, `len(r\'ta\\ta\')`, and how many backslashes you need in a NON-raw string to match a single literal backslash `\\` in regex:',
    options: [
      '4, 5, and 4 backslashes (`\'\\\\\\\\\'` — vs. 2 in raw `r\'\\\\\'`)!',
      '5, 5, and 2 backslashes.',
      '4, 4, and 2 backslashes.',
      '6, 5, and 3 backslashes.'
    ],
    answer: 0,
    why: 'In `\'ta\\ta\'`, `\\t` is 1 tab char → len 4. In `r\'ta\\ta\'`, `\\` and `t` are 2 separate chars → len 5. To match 1 literal `\\`, regex needs `\\\\`, which in a non-raw Python string requires escaping BOTH backslashes: `\'\\\\\\\\\'`!'
  },
  {
    id: 'ch12-3', ch: 'ch12', ref: 'Ex. 12.9', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Which strings contain a substring matched by `ab+c*d`?',
    code: '1) abbccd   2) accd   3) aabcd   4) abc   5) abbdd',
    options: [
      '1, 3, and 5 (all have `a`, 1+ `b`, 0+ `c`, then `d`)!',
      '1 and 3 only (5 fails because there is no c).',
      '1, 2, 3, and 5.',
      'Only 1 (3 fails because of double a).'
    ],
    answer: 0,
    why: '`+` means 1 or more (so `accd` fails: zero `b`s); `*` means 0 or more (so `abbdd` matches `abbd`!); and `re.findall` searches substrings (so `aabcd` matches `abcd`!).'
  },
  {
    id: 'ch12-4', ch: 'ch12', ref: 'Ex. 12.24', tier: 2, type: 'mc', bigReview: false,
    prompt: 'What do `re.findall(r\'a+\', \'aaaaaaa\')` and `re.findall(r\'aaa\', \'aaaaaaa\')` return (7 a’s), and WHY?',
    options: [
      '[\'a\',\'a\',...] (7 items) and [\'aaa\',\'aaa\',\'aaa\',\'aaa\',\'aaa\'] (5 overlapping matches).',
      '[\'aaaaaaa\'] (1 greedy match) and [\'aaa\', \'aaa\'] (2 non-overlapping matches; the 7th "a" is left over)!',
      '[\'aaaaaaa\'] and [\'aaa\'] (only the first match).',
      '[\'aaa\', \'aaa\', \'a\'] for both.'
    ],
    answer: 1,
    why: 'Regex quantifiers are GREEDY (consume as much as possible: `a+` eats all 7) and `findall` is NON-OVERLAPPING (once chars 0–2 match `aaa`, scanning resumes at index 3 → chars 3–5 → 2 matches total).'
  },
  {
    id: 'ch12-5', ch: 'ch12', ref: 'Ex. 12.31', tier: 2, type: 'mc', bigReview: false,
    prompt: 'What is the difference between `.+`, `\\.+`, and `[.]+` in Python regex?',
    options: [
      'All three match one or more literal periods.',
      '`.+` matches 1+ of ANY character except newline; BOTH `\\.+` and `[.]+` match 1+ literal periods (because `.` loses its wildcard meaning inside `[...]`)!',
      '`[.]+` matches any character including newline.',
      '`\\.+` is a syntax error.'
    ],
    answer: 1,
    why: 'Outside `[...]`, `.` is the wildcard "any char except \\n". Inside `[...]`, special chars like `.` and `+` become ordinary literals!'
  },
  {
    id: 'ch12-6', ch: 'ch12', ref: 'Ex. 12.6 & 12.26', tier: 1, type: 'mc', bigReview: false,
    prompt: 'In `r\'\\d \\+ \\d\'`, why is the backslash in front of `+` required, and what do `\\d`, `\\w`, `\\s`, `\\A` stand for?',
    options: [
      'Without `\\`, `+` means "1 or more spaces"! `\\d`=digit, `\\w`=word char (letters/digits/_), `\\s`=whitespace, `\\A`=start of string.',
      '`\\+` means 1 or more digits; `\\A` means any capital letter.',
      '`\\+` is optional; `\\s` means sentence boundary.',
      '`\\w` matches only lowercase vowels.'
    ],
    answer: 0,
    why: 'Operators like `+`, `*`, `?`, `.`, `(`, `)` must be escaped with `\\` whenever you want to match the literal symbol itself.'
  },
  {
    id: 'ch12-7', ch: 'ch12', ref: 'Ex. 12.20, 12.27, 12.30', tier: 3, type: 'paper', bigReview: true,
    prompt: 'On paper: Write modular raw/f-string regexes to match (a) English indefinite articles ("a", "an", "A", "An") without matching inside words like "and" or "cat"; (b) simple integer arithmetic like `123 + 45` or `12-7` (optional spaces, operators + - * /).',
    hint: 'Use \\b word boundaries, [Aa]n?, \\d+, \\s*, and escape + and * (or put operators in [+-*/] carefully with - escaped or at end!).',
    modelAnswer: '(a) r\'\\b[Aa]n?\\b\'\n\n(b)\nnum = r\'\\d+\'\nop = r\'[+*/-]\'   # hyphen at end so it is literal!\nexpr = fr\'{num}\\s*{op}\\s*{num}\'',
    why: 'Putting `-` at the start or end of `[...]` avoids creating a character range, and combining pieces with `fr\'...\'` makes regexes vastly more readable (Ex. 12.30)!'
  },

  // ==================== CH13: REGEX PART 2 (GROUPS, SPANS, BACKREFS) ====================
  {
    id: 'ch13-1', ch: 'ch13', ref: 'Ex. 13.17', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Predict the EXACT return values of all 4 calls on `"abab"` (HUGE exam trap!):',
    code: '1) re.findall(r\'ab\', \'abab\')\n2) re.findall(r\'(a)b\', \'abab\')\n3) re.findall(r\'(a)(b)\', \'abab\')\n4) re.findall(r\'((a)b)\', \'abab\')',
    options: [
      'All four return `[\'ab\', \'ab\']`.',
      '1) `[\'ab\',\'ab\']` · 2) `[\'a\',\'a\']` (only group 1!) · 3) `[(\'a\',\'b\'),(\'a\',\'b\')]` (tuples of groups!) · 4) `[(\'ab\',\'a\'),(\'ab\',\'a\')]` (outer then inner group)!',
      '2) returns `[\'ab\', \'a\']`; 3) returns `[\'a\', \'b\', \'a\', \'b\']`.',
      '4) raises an error because nested groups are forbidden.'
    ],
    answer: 1,
    why: 'Capturing parentheses change what `re.findall` returns! 0 groups → full match; 1 group → ONLY group 1; 2+ groups → tuples of groups ordered by opening `(`.'
  },
  {
    id: 'ch13-2', ch: 'ch13', ref: 'Ex. 13.18–13.19', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Compare these two `re.findall` calls on `"aabbaabb"`:',
    code: 'A) re.findall(r\'(a+)(b+)\', \'aabbaabb\')\nB) re.findall(r\'(a)+(b)+\', \'aabbaabb\')',
    options: [
      'Both return `[(\'aa\', \'bb\'), (\'aa\', \'bb\')]`.',
      'A returns `[(\'aa\', \'bb\'), (\'aa\', \'bb\')]`, while B returns `[(\'a\', \'b\'), (\'a\', \'b\')]` because a repeated capturing group overwrites itself and keeps only its LAST iteration!',
      'B returns `[(\'a\',\'a\',\'b\',\'b\')]`.',
      'B raises a regex error.'
    ],
    answer: 1,
    why: 'In `(a)+`, the group matches one `"a"`, then matches a second `"a"` overwriting group 1—so only the final single `"a"` is captured!'
  },
  {
    id: 'ch13-3', ch: 'ch13', ref: 'Ex. 13.20–13.22', tier: 1, type: 'mc', bigReview: true,
    prompt: 'WHY do non-capturing parentheses `(?:...)` exist in Python regex?',
    options: [
      'They make matching case-insensitive.',
      'When you need parentheses ONLY for operator precedence (like `(?:ab)+c`) and do NOT want them to capture a group or hijack `re.findall`’s output!',
      'They match literal parentheses `(` and `)`.',
      'They prevent greedy matching.'
    ],
    answer: 1,
    why: 'Compare `re.findall(r\'(ab)+c\', \'ababc\')` → `[\'ab\']` vs. `re.findall(r\'(?:ab)+c\', \'ababc\')` → `[\'ababc\']`!'
  },
  {
    id: 'ch13-4', ch: 'ch13', ref: 'Ex. 13.8–13.15', tier: 1, type: 'mc', bigReview: false,
    prompt: 'How does `re.finditer` differ from `re.findall`, and what do `m.group(0)`, `m.group(1)`, and `m.span()` return on a Match object `m`?',
    options: [
      '`finditer` returns a lazy iterator of `Match` objects (instead of a list of strings). `m.group(0)` (same as `m.group()`) = full match; `m.group(1)` = 1st capturing group (IndexError if no groups!); `m.span()` = `(start, end)` char indices.',
      '`finditer` returns a list of indices only; `m.group(0)` is the 1st capturing group.',
      '`finditer` modifies the string in-place.',
      '`m.span()` returns the length of the match as an int.'
    ],
    answer: 0,
    why: 'Whenever you need character positions (`span()`) OR want full matches alongside specific groups cleanly, reach for `re.finditer`!'
  },
  {
    id: 'ch13-5', ch: 'ch13', ref: 'Ex. 13.28–13.30', tier: 2, type: 'mc', bigReview: true,
    prompt: 'What does `r\'(h[aeio])\\1+\'` match that `r\'(h[aeio])(h[aeio])+\'` rejects—and how many matches does `r\'(\\b\\w+\\b)\\s\\1\'` find on `"test test test"`?',
    options: [
      '`\\1` enforces repeating the EXACT same syllable captured by group 1 (matches "hahaha"/"hehehe", rejects "hahohi"); on `"test test test"`, `(\\b\\w+\\b)\\s\\1` finds ONLY 1 match ("test test") because matches are non-overlapping!',
      '`\\1` matches the digit 1; on `"test test test"` it finds 2 matches.',
      'Both laughter regexes match the exact same strings.',
      '`(\\b\\w+\\b)\\s\\1` matches the whole `"test test test"` as 1 match.'
    ],
    answer: 0,
    why: 'Backreference `\\1` checks identity with whatever group 1 actually matched! And after matching the first `"test test"`, scanning continues at the 3rd `"test"`, which has no following `"test"`.'
  },
  {
    id: 'ch13-6', ch: 'ch13', ref: 'Ex. 13.6', tier: 2, type: 'mc', bigReview: false,
    prompt: 'What do the two regex extensions `(?i)` and `(?<!Dr)\\.` do in `re.findall(r\'(?i)the\', text)` and `re.split(r\'(?<!Dr)\\.\', text)`?',
    options: [
      '`(?i)` turns on case-insensitive matching (matches "The" and "the"); `(?<!Dr)\\.` is a negative lookbehind that matches a period ONLY when NOT immediately preceded by "Dr" (avoiding splitting on "Dr. Freud")!',
      '`(?i)` matches only the letter i; `(?<!Dr)` splits only after "Dr.".',
      'Both are non-capturing groups.',
      'They are invalid in Python and only work in sed.'
    ],
    answer: 0,
    why: 'Lookbehinds check context BEFORE a match without consuming those characters—super handy for linguistic sentence splitting!'
  },
  {
    id: 'ch13-7', ch: 'ch13', ref: 'Ex. 13.22', tier: 3, type: 'paper', bigReview: true,
    prompt: 'On paper: Write a regex for `re.findall` that extracts the word immediately following one or more occurrences of "very" (e.g. from `"very very eagerly"` → `"eagerly"`, and `"very same"` → `"same"`), using capturing parens ONLY for the target word and non-capturing parens elsewhere.',
    hint: 'Match one or more `(?:very\\s+)+` followed by a capturing group `(\\w+)` (or `[a-zA-Z]+`).',
    modelAnswer: 're.findall(r\'\\b(?:very\\s+)+(\\w+)\', text)',
    why: 'Because `(?:very\\s+)+` is non-capturing, `re.findall` sees ONLY the single capturing group `(\\w+)` and returns `[\'eagerly\', \'same\']` cleanly!'
  },

  // ==================== CH14: GENERATORS, ITERATORS & YIELD ====================
  {
    id: 'ch14-1', ch: 'ch14', ref: 'Ex. 14.15–14.19', tier: 1, type: 'mc', bigReview: true,
    prompt: 'What is the exact difference between an ITERABLE (like a list, str, or set) and an ITERATOR (like a generator or `zip` object)?',
    options: [
      'An iterable implements `__iter__()` (can be looped over repeatedly, does NOT support `next()`); an iterator implements `__next__()` (and `__iter__` returning itself), yields items lazily one by one until `StopIteration`, and is ONE-SHOT!',
      'An iterator can be indexed with `[0]`; an iterable cannot.',
      'Lists and strings are iterators; generators are only iterables.',
      'Iterators always use more RAM than iterables.'
    ],
    answer: 0,
    why: 'Every iterator (including every generator) is iterable, but NOT every iterable is an iterator! A `for`-loop simply calls `iter(obj)` once, then `next()` in a `while True` loop until `StopIteration`.'
  },
  {
    id: 'ch14-2', ch: 'ch14', ref: 'Ex. 14.9 & 14.23', tier: 2, type: 'mc', bigReview: true,
    prompt: 'What does the SECOND `for`-loop print here (and what happens if you loop over `sys.stdin` twice)?',
    code: 'nums = (n for n in range(3))\nfor n in nums: print("A:", n)\nfor n in nums: print("B:", n)',
    options: [
      'A: 0, 1, 2 and then B: 0, 1, 2.',
      'A: 0, 1, 2 — and NOTHING for B! Generators (and `sys.stdin`) are one-shot iterators; once exhausted, a second loop yields zero items.',
      'StopIteration crash on the second loop.',
      'B: 2, 1, 0.'
    ],
    answer: 1,
    why: 'The `for`-loop catches `StopIteration` silently and finishes immediately when an iterator is already exhausted. To loop twice over `sys.stdin`, you’d have to store lines in a list first (trading RAM for reusability).'
  },
  {
    id: 'ch14-3', ch: 'ch14', ref: 'Ex. 14.10–14.11', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Trace this code to see how "lazy" generators really are! What gets printed?',
    code: 'nums = [0, 1, 2, 3, 4]\ngen = (n for n in nums)\nprint(next(gen))\nprint(next(gen))\nnums[3] = "hello?"\nprint(next(gen))\nprint(next(gen))',
    options: [
      '0, 1, 2, 3 (gen copied nums when created).',
      '0, 1, 2, hello? (gen only reads `nums[3]` at the exact moment `next(gen)` asks for it!).',
      'RuntimeError: list mutated during iteration.',
      '0, 1, hello?, 4.'
    ],
    answer: 1,
    why: 'A generator is a lazy recipe, NOT a snapshot copy! Even appending to `nums` before `gen` reaches the end causes `gen` to yield the newly appended item too.'
  },
  {
    id: 'ch14-4', ch: 'ch14', ref: 'Ex. 14.13–14.14', tier: 2, type: 'mc', bigReview: false,
    prompt: 'Which built-in crashes if you pass it a generator `(n for n in range(5))` instead of a list?',
    options: [
      'sum(...)',
      'max(...)',
      'min(...)',
      'len(...) — raises TypeError because a lazy generator doesn’t know its length in advance!'
    ],
    answer: 3,
    why: '`sum`, `max`, and `min` stream items one at a time in O(1) memory, so `sum(n**2 for n in range(10**7))` is hugely space-efficient. `len()` requires an already-known size.'
  },
  {
    id: 'ch14-5', ch: 'ch14', ref: 'Ex. 14.24 & 14.29', tier: 2, type: 'mc', bigReview: true,
    prompt: 'You must process a 10 GB text file. Which way of iterating uses O(1) memory AND starts producing output immediately ("responsiveness")?',
    options: [
      '`for line in file.readlines(): ...`',
      '`for line in file.read().split("\\n"): ...`',
      '`for line in file: ...` (or `for line in sys.stdin: print(len(line))`)',
      '`for line in list(sys.stdin): ...`'
    ],
    answer: 2,
    why: '`readlines()`, `read()`, and `list(sys.stdin)` all load the ENTIRE 10 GB into RAM before the first iteration even starts! Iterating directly over `file` or `sys.stdin` streams one line at a time.'
  },
  {
    id: 'ch14-6', ch: 'ch14', ref: 'Ex. 14.36–14.44', tier: 2, type: 'mc', bigReview: false,
    prompt: 'What happens when you CALL a function containing `yield` (e.g. `g = count_to_three()`), and what happens if `return` is reached inside a generator function?',
    options: [
      'Calling it immediately runs the body and returns a list; `return` adds one final item.',
      'Calling it does NOT run the body yet—it returns a fresh generator object! Each `next(g)` runs up to the next `yield` and pauses; reaching `return` stops the generator (raises `StopIteration`).',
      'A function cannot contain both `yield` and `return`.',
      'Calling `count_to_three()` a second time resumes the old exhausted generator.'
    ],
    answer: 1,
    why: 'Remember Matthijs’s tip: "yield = polite (give way)". Each call to the generator function constructs a brand-new, independent generator starting at the top.'
  },
  {
    id: 'ch14-7', ch: 'ch14', ref: 'Ex. 14.21 & 14.45', tier: 3, type: 'paper', bigReview: true,
    prompt: 'On paper: (a) Rewrite `invert_strings(strings)` below as a space-efficient generator function using `yield` (no gatherer list!). (b) Also write the 3-step `iter`/`while`/`next` recipe that a Python `for`-loop is shorthand for.',
    code: 'def invert_strings(strings):\n    res = []\n    for s in strings:\n        res.append(s[::-1])\n    return res',
    hint: 'Replace gatherer list with `yield s[::-1]`. For (b), call `it = iter(obj)` then `while True: try: x = next(it) except StopIteration: break`.',
    modelAnswer: '(a)\ndef invert_strings(strings):\n    for s in strings:\n        yield s[::-1]\n\n(b) What `for x in obj:` does under the hood:\nit = iter(obj)\nwhile True:\n    try:\n        x = next(it)\n    except StopIteration:\n        break\n    # ...loop body...',
    why: 'The `yield` version is shorter, uses O(1) memory, works on generator inputs too, and callers who DO want a list can always just call `list(invert_strings(x))`!'
  },

  // ==================== CH15: EFFICIENCY, BIG-O, CACHING & W13 OOP ====================
  {
    id: 'ch15-1', ch: 'ch15', ref: 'Ex. 15.1–15.2 & week12.py', tier: 1, type: 'mc', bigReview: true,
    prompt: 'Spot the massive time-inefficiency in this code and how to fix it in ONE move:',
    code: 'for line in sys.stdin:\n    nlp = spacy.load("en_core_web_lg")\n    doc = nlp(line)\n    print(len(doc))',
    options: [
      'Use `sys.stdin.read()` instead of looping.',
      'Move `nlp = spacy.load("en_core_web_lg")` ABOVE the `for`-loop so the giant model is loaded ONCE instead of reloaded on every single line!',
      'Replace `len(doc)` with a counter variable.',
      'Add `@functools.cache` above the `for`-loop.'
    ],
    answer: 1,
    why: 'Culprit #1 of slow NLP scripts: repeating expensive one-time setup (loading models, tokenizing the whole text in Ex. 15.2) inside a loop!'
  },
  {
    id: 'ch15-2', ch: 'ch15', ref: 'Ex. 15.9–15.10 & 15.14', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Compare these two ways of counting tokens in a long book. Which is dramatically faster and what are their Big-O time complexities?',
    code: 'counts1 = {t: tokens.count(t) for t in set(tokens)}\ncounts2 = collections.Counter(tokens)',
    options: [
      'Both are O(n) because there is only one loop.',
      '`counts2` is O(n) (one pass); `counts1` is up to O(n²) because `tokens.count(t)` scans the ENTIRE `tokens` list (O(n)) for every unique token!',
      '`counts1` is faster because sets are O(1).',
      'Both are O(n²).'
    ],
    answer: 1,
    why: 'Hidden nested loops! Calling an O(n) method (`list.count`, `x in list`) inside a loop over `n` items quietly explodes runtime from O(n) to O(n²).'
  },
  {
    id: 'ch15-3', ch: 'ch15', ref: 'Ex. 15.13 & 15.15', tier: 2, type: 'mc', bigReview: true,
    prompt: 'What are the time complexities of Program A and Program B (where `inputs` has length n)?',
    code: '# Program A                            # Program B\ndef helper(items):                     for x in inputs:\n    for y in items: do_work()              for d in ["mo","tu","we","th","fr","sa","su"]:\nfor x in inputs: helper(inputs)                do_work()',
    options: [
      'Program A is O(n) (helper avoids nesting); Program B is O(n²).',
      'Program A is O(n²) (moving the inner loop into a helper STILL runs n × n times!); Program B is O(n) (inner list is fixed constant size 7, so 7n = O(n))!',
      'Both are O(n²).',
      'Both are O(n).'
    ],
    answer: 1,
    why: 'Hiding a loop inside a function does NOT eliminate O(n²)! Conversely, looping over a fixed-size constant list (7 days) multiplies by a constant factor 7, which is still linear O(n)!'
  },
  {
    id: 'ch15-4', ch: 'ch15', ref: 'Ex. 15.5–15.8 & week12.py', tier: 1, type: 'mc', bigReview: true,
    prompt: 'How does caching / memoization (manual dict or `@functools.cache`) speed up repeated calls like `factorial(100)`, `factorial(101)`, `factorial(102)`, and what trade-off does it make?',
    options: [
      'It saves computed results in a dictionary so future calls look them up in O(1) instead of recomputing — trading a bit of SPACE (RAM) for a big win in TIME!',
      'It saves both time AND space equally.',
      'It converts recursive functions into generators.',
      'It deletes unused variables from memory.'
    ],
    answer: 0,
    why: 'Time–space trade-off! Storing previously computed results costs memory (the cache dict), in exchange for skipping redundant computation.'
  },
  {
    id: 'ch15-5', ch: 'ch15', ref: 'Ex. 15.3', tier: 2, type: 'mc', bigReview: false,
    prompt: 'In `contains_even(nums)`, returning `True` immediately on the first even number avoids scanning the rest of the list. In what ONE circumstance is this early-exit version NOT faster than scanning the whole list?',
    options: [
      'When all numbers are even.',
      'When the list has NO even numbers at all (or the only even number is at the very last element) — worst case is still O(n)!',
      'When the list is sorted.',
      'When the list has fewer than 100 elements.'
    ],
    answer: 1,
    why: 'Early `return`/`break` dramatically speeds up typical cases, while worst-case Big-O remains O(n) if you have to inspect every element to confirm none are even.'
  },
  {
    id: 'ch15-6', ch: 'ch15', ref: 'Week 13 OOP (description.md)', tier: 2, type: 'mc', bigReview: true,
    prompt: 'Matthijs’s Week 13 OOP example! What does `print(fakeint(5) + fakeint(8))` output, and WHY?',
    code: 'class fakeint(int):\n    def __add__(self, n):\n        return super().__sub__(n)\n    def __sub__(self, n):\n        return super().__add__(n)\n\nprint(fakeint(5) + fakeint(8))',
    options: [
      '13 (int cannot be subclassed).',
      '-3! `fakeint` inherits from `int`, overrides `+` (`__add__`), and delegates to parent `int.__sub__` via `super().__sub__(n)` → 5 - 8 = -3!',
      '3 (8 - 5).',
      'RecursionError (infinite loop between __add__ and __sub__).'
    ],
    answer: 1,
    why: 'Because `super().__sub__(n)` calls the PARENT class (`int`)’s real subtraction (NOT `fakeint.__sub__`), there is no infinite recursion: `5 - 8 = -3`!'
  },
  {
    id: 'ch15-7', ch: 'ch15', ref: 'week12.py & Ex. 15.9', tier: 3, type: 'paper', bigReview: true,
    prompt: 'On paper: The code below checks if `sys.stdin` contains any duplicate line, but it is BOTH O(n²) time AND O(n) unnecessary double-looping. Rewrite it cleanly in ~6 lines using a `set` so it streams line-by-line and exits early as soon as a duplicate appears!',
    code: 'lines = list(sys.stdin)\nfor i, l1 in enumerate(lines):\n    for j, l2 in enumerate(lines):\n        if i != j and l1 == l2:\n            print("Duplicate!"); exit()',
    hint: 'Keep `seen = set()`, iterate `for line in sys.stdin:`, check `if line in seen:` (O(1) avg!), else `seen.add(line)`.',
    modelAnswer: 'import sys\n\nseen = set()\nfor line in sys.stdin:\n    if line in seen:\n        print("Duplicate!")\n        break   # (or exit())\n    seen.add(line)',
    why: 'Matches Matthijs’s `week12.py`! Membership check `line in seen` is O(1) average on a hash set (instead of scanning all previous lines), so the whole loop drops from O(n²) to O(n) AND stops immediately on the first duplicate!'
  }
];
