import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";
import { container } from "../services/cosmosClient";
import { PatchOperation } from "@azure/cosmos"; // Import tipe PatchOperation

export async function UpdateTask(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  try {
    const body = (await request.json()) as Record<string, any>;
    const taskId = request.query.get("id");
    const organizationId = request.query.get("organizationId");

    if (!taskId || !organizationId) {
      return { status: 400, body: "id dan organizationId diperlukan." };
    }

    const patchRequests: PatchOperation[] = Object.keys(body).map((key) => ({
      op: "set",
      path: `/${key}`,
      value: body[key],
    }));

    const { resource: updatedTask } = await container
      .item(taskId, organizationId)
      .patch(patchRequests); //

    return { jsonBody: updatedTask, status: 200 };
  } catch (error) {
    context.error("Gagal memperbarui tugas:", error);
    return { status: 500 };
  }
}

app.http("UpdateTask", {
  methods: ["POST"],
  authLevel: "anonymous",
  handler: UpdateTask,
});
