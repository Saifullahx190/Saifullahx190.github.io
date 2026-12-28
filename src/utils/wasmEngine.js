// Real hand-assembled WebAssembly v1 binary (FNV-1a 32-bit tight compute kernel)
const WASM_BINARY = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 6, 1, 96, 1, 127, 1, 127, 3, 2, 1, 0, 7, 11, 1, 7, 99, 111, 109, 112, 117, 116, 101, 0, 0, 10, 55, 1, 53, 1, 2, 127, 65, 197, 187, 242, 136, 120, 33, 1, 65, 0, 33, 2, 2, 64, 3, 64, 32, 2, 32, 0, 78, 13, 1, 32, 1, 32, 2, 115, 65, 147, 131, 128, 8, 108, 33, 1, 32, 2, 65, 1, 106, 33, 2, 12, 0, 11, 11, 32, 1, 11]);

let cachedInstance = null;

export const getWasmEngine = async () => {
  if (cachedInstance) return cachedInstance;
  if (typeof WebAssembly === "undefined") {
    throw new Error("WebAssembly not supported in this browser");
  }
  const { instance } = await WebAssembly.instantiate(WASM_BINARY);
  cachedInstance = instance.exports;
  return cachedInstance;
};

export const runWasmVsJsBenchmark = async (iterations = 15000000) => {
  const engine = await getWasmEngine();

  const t0 = performance.now();
  const wasmHash = (engine.compute(iterations) >>> 0).toString(16).toUpperCase().padStart(8, "0");
  const wasmMs = Math.max(0.05, +(performance.now() - t0).toFixed(2));

  const t1 = performance.now();
  let acc = 2166136261;
  for (let i = 0; i < iterations; i++) {
    acc = Math.imul(acc ^ i, 16777619) >>> 0;
  }
  const jsHash = acc.toString(16).toUpperCase().padStart(8, "0");
  const jsMs = Math.max(0.05, +(performance.now() - t1).toFixed(2));

  return {
    iterations,
    wasmMs,
    jsMs,
    speedup: +(jsMs / wasmMs).toFixed(2),
    wasmHash,
    jsHash,
    verified: wasmHash === jsHash,
    binaryBytes: WASM_BINARY.byteLength,
  };
};
