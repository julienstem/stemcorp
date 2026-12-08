const FLAC_HEADER_LENGTH = 42;
const STREAMINFO_BLOCK_TYPE = 0;
const STREAMINFO_BLOCK_LENGTH = 34;

const durationRequests = new Map<string, Promise<number>>();

export function readFlacDuration(fileUrl: string): Promise<number> {
  const cachedRequest = durationRequests.get(fileUrl);
  if (cachedRequest) {
    return cachedRequest;
  }

  const request = loadFlacDuration(fileUrl);
  durationRequests.set(fileUrl, request);
  void request.catch(() => {
    if (durationRequests.get(fileUrl) === request) {
      durationRequests.delete(fileUrl);
    }
  });
  return request;
}

export function parseFlacDuration(header: Uint8Array): number {
  if (
    header.length < FLAC_HEADER_LENGTH ||
    String.fromCharCode(...header.subarray(0, 4)) !== "fLaC" ||
    (header[4] & 0x7f) !== STREAMINFO_BLOCK_TYPE
  ) {
    throw new Error("Invalid or incomplete FLAC STREAMINFO header");
  }

  const blockLength =
    (header[5] << 16) | (header[6] << 8) | header[7];
  if (blockLength < STREAMINFO_BLOCK_LENGTH) {
    throw new Error("FLAC STREAMINFO block is incomplete");
  }

  const sampleRate =
    (header[18] << 12) | (header[19] << 4) | (header[20] >> 4);
  const totalSamples =
    (header[21] & 0x0f) * 2 ** 32 +
    header[22] * 2 ** 24 +
    header[23] * 2 ** 16 +
    header[24] * 2 ** 8 +
    header[25];

  if (sampleRate === 0 || totalSamples === 0) {
    throw new Error("FLAC STREAMINFO does not contain a duration");
  }

  return Math.round(totalSamples / sampleRate);
}

async function loadFlacDuration(fileUrl: string): Promise<number> {
  const response = await fetch(fileUrl, {
    headers: { Range: `bytes=0-${FLAC_HEADER_LENGTH - 1}` },
  });
  if (!response.ok) {
    throw new Error(
      `Unable to read FLAC metadata (${response.status} ${response.statusText})`,
    );
  }

  if (!response.body) {
    throw new Error("FLAC metadata response has no readable body");
  }

  const reader = response.body.getReader();
  const header = new Uint8Array(FLAC_HEADER_LENGTH);
  let bytesRead = 0;

  while (bytesRead < header.length) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    const bytesToCopy = Math.min(value.length, header.length - bytesRead);
    header.set(value.subarray(0, bytesToCopy), bytesRead);
    bytesRead += bytesToCopy;
  }

  if (bytesRead === header.length) {
    await reader.cancel();
  }

  return parseFlacDuration(header);
}
