// DEMO: a fake of blobStorageConnector from @defra/bng-connectors-lib, so the
// demo runs on CDP without Azure Blob storage. Nothing is ever stored.
import { readFile } from 'fs/promises'
import { finished } from 'stream/promises'

const downloadFile = new URL('./test_12kb.pdf', import.meta.url)

// Reads the uploaded file to the end and throws it away.
const uploadStream = async (_config, stream) => {
  stream.resume()
  await finished(stream)
}

// Returns a clean scan result, in the same shape as Azure's getTags.
const getBlobTags = async _config => ({
  tags: { 'Malware Scanning scan result': 'No threats found' }
})

// Returns the same small PDF for every download.
const downloadToBufferIfExists = async (_logger, _config) => readFile(downloadFile)

const deleteBlobIfExists = async _config => false

export const blobStorageConnector = Object.freeze({
  uploadStream,
  getBlobTags,
  downloadToBufferIfExists,
  deleteBlobIfExists
})
