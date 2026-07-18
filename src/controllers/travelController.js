import { memoryService } from "../services/memoryService.js";
import { retrievalService } from "../services/retrievalService.js";

export async function travel(req, res) {
  const session = memoryService.getOrCreate(req.body.sessionId);
  memoryService.resetTravelContext(session, req.body);
  const retrieval = await retrievalService.travelContext(req.body);

  res.json({
    session: memoryService.publicSession(session),
    retrieval: {
      activeDay: retrieval.activeDay,
      folders: retrieval.folders,
      files: retrieval.files,
      contextPreview: retrieval.context.files.slice(0, 8).map((file) => ({
        path: file.path,
        folder: file.folder,
        id: file.id,
        title: file.metadata?.title
      }))
    }
  });
}

export const changeDay = travel;
