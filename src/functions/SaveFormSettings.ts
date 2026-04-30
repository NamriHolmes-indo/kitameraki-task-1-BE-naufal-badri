import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";
import { settingsContainer } from "../services/cosmosClient";

export async function SaveFormSettings(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  try {
    const body = (await request.json()) as {
      organizationId: string;
      rows: any[];
    };

    if (!body.organizationId || !body.rows) {
      return {
        status: 400,
        body: "Data tidak lengkap. organizationId dan rows diperlukan.",
      };
    }

    const settingsItem = {
      id: body.organizationId,
      organizationId: body.organizationId,
      rows: body.rows,
      updatedAt: new Date().toISOString(),
    };

    const { resource: updatedResource } =
      await settingsContainer.items.upsert(settingsItem);

    context.log(`Berhasil memperbarui setting untuk: ${body.organizationId}`);

    return {
      status: 200,
      jsonBody: updatedResource,
    };
  } catch (error) {
    context.error("Gagal menyimpan/memperbarui setting form:", error);
    return { status: 500, body: "Terjadi kesalahan internal server." };
  }
}

app.http("SaveFormSettings", {
  methods: ["POST"],
  authLevel: "anonymous",
  handler: SaveFormSettings,
});
