import path from 'path'
import { blobStorageConnector } from '../../utils/fake-blob-storage/index.js'
import constants from '../../utils/constants.js'

const downloadHabitatPlanFile = async (request, h) => {
  const blobName = request.yar.get(constants.redisKeys.HABITAT_PLAN_LOCATION)
  const config = {
    blobName,
    containerName: constants.BLOB_STORAGE_CONTAINER
  }
  const buffer = await blobStorageConnector.downloadToBufferIfExists(request.logger, config)
  return h.response(buffer).header('Content-Disposition', 'attachment; filename= ' + path.basename(blobName))
}

export default {
  method: 'GET',
  path: constants.routes.DOWNLOAD_HABITAT_PLAN_FILE,
  handler: downloadHabitatPlanFile
}
