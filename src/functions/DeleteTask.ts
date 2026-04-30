import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";
import { taskContainer } from "../services/cosmosClient";

export async function DeleteTask(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  try {
    const taskId = request.query.get("id");
    const organizationId = request.query.get("organizationId");

    if (!taskId || !organizationId) {
      return { status: 400, body: "id dan organizationId diperlukan." };
    }

    await taskContainer.item(taskId, organizationId).delete();

    return { status: 200, body: "Tugas berhasil dihapus." };
  } catch (error) {
    context.error("Gagal menghapus tugas:", error);
    return { status: 500 };
  }
}

app.http("DeleteTask", {
  methods: ["DELETE"],
  authLevel: "anonymous",
  handler: DeleteTask,
});
