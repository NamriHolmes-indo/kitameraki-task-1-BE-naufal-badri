import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";
import { container } from "../services/cosmosClient"; // Gunakan client terpusat

export async function InsertTask(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  try {
    const body = await request.json();

    if (!body) {
      return { status: 400, body: "Data tugas diperlukan." };
    }

    const { resource: createdTask } = await container.items.create(body);

    return { jsonBody: createdTask, status: 201 };
  } catch (error) {
    context.error("Gagal memasukkan tugas:", error);
    return { status: 500, body: "Terjadi kesalahan pada server." };
  }
}

app.http("InsertTask", {
  methods: ["POST"],
  authLevel: "anonymous",
  handler: InsertTask,
});
