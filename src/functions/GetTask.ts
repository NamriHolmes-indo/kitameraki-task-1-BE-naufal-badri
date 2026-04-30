import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";
import { taskContainer } from "../services/cosmosClient";

export async function GetTask(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  try {
    const taskId = request.query.get("id");
    const organizationId = request.query.get("organizationId");

    if (!taskId || !organizationId) {
      return { status: 400, body: "id dan organizationId diperlukan." };
    }

    const { resource: task } = await taskContainer
      .item(taskId, organizationId)
      .read();

    if (!task) {
      return { status: 404, body: "Tugas tidak ditemukan." };
    }

    return { jsonBody: task, status: 200 };
  } catch (error) {
    context.error("Gagal mengambil detail tugas:", error);
    return { status: 500 };
  }
}

app.http("GetTask", {
  methods: ["GET"],
  authLevel: "anonymous",
  handler: GetTask,
});
