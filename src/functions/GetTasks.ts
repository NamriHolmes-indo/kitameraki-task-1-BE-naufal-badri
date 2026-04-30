import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";
import { taskContainer } from "../services/cosmosClient";

export async function GetTasks(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  try {
    const organizationId = request.query.get("organizationId");

    const querySpec = {
      query: "SELECT * FROM c WHERE c.organizationId = @orgId",
      parameters: [{ name: "@orgId", value: organizationId }],
    };

    const { resources } = await taskContainer.items.query(querySpec).fetchAll();

    return { jsonBody: resources, status: 200 };
  } catch (error) {
    context.error("Gagal mengambil daftar tugas:", error);
    return { status: 500 };
  }
}

app.http("GetTasks", {
  methods: ["GET"],
  authLevel: "anonymous",
  handler: GetTasks,
});
