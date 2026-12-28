self.onmessage = (e) => {
  const { buffer, iterations = 180000 } = e.data || {};
  const t0 = performance.now();

  // Heavy prime sieve + buffer checksum inside dedicated thread
  const view = new Uint32Array(buffer);
  let primes = 0;
  let checksum = 2166136261;

  for (let n = 2; n < iterations; n++) {
    let isPrime = true;
    const lim = Math.sqrt(n) | 0;
    for (let d = 2; d <= lim; d++) {
      if (n % d === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) primes++;
  }

  for (let i = 0; i < view.length; i += 4) {
    checksum ^= (view[i] ^ (i * 2654435761)) >>> 0;
    checksum = Math.imul(checksum, 16777619) >>> 0;
    view[i] = checksum;
  }

  const durationMs = +(performance.now() - t0).toFixed(2);
  const mb = buffer.byteLength / (1024 * 1024);
  const throughput = durationMs > 0 ? +(mb / (durationMs / 1000)).toFixed(1) : 0;

  self.postMessage(
    {
      durationMs,
      primes,
      checksum: checksum.toString(16).toUpperCase().padStart(8, "0"),
      throughput,
      bytes: buffer.byteLength,
      buffer,
    },
    [buffer]
  );
};
