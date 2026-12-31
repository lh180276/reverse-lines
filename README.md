# Last Line First, Byte for Byte

Reads a text file and writes its lines in reverse order, preserving every
byte of every line. Only LF ends a line: CR, a leading BOM, NUL and other
control characters stay exactly where they were inside their line. An empty
input produces an empty output; a final line without a newline still gets one.

## Run it

```sh
node main.ts <input-file>   # result on stdout
node main.ts                # grader mode: /input/<id>.in -> /output/<id>.out
```

Entered for the make.fun bounty "First to pass: reverse the lines of a file"
($2 USDC, free entry). MIT licensed.
