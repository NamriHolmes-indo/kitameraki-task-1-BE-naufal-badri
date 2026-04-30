import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";
import { taskContainer } from "../services/cosmosClient";

export async function BulkDeleteTasks(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  try {
    const taskIds = (await request.json()) as string[];
    const organizationId = request.query.get("organizationId");

    if (!taskIds || !Array.isArray(taskIds) || !organizationId) {
      return { status: 400, body: "Data tidak valid." };
    }

    await Promise.all(
      taskIds.map((id) => taskContainer.item(id, organizationId).delete()),
    );

    return { status: 200, body: "Semua tugas berhasil dihapus." };
  } catch (error) {
    context.error("Gagal menghapus masal tugas:", error);
    return { status: 500 };
  }
}

app.http("BulkDeleteTasks", {
  methods: ["DELETE"],
  authLevel: "anonymous",
  handler: BulkDeleteTasks,
});
