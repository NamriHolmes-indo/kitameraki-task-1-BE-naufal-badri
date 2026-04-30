import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";
import { settingsContainer } from "../services/cosmosClient";

export async function GetFormSettings(
  request: HttpRequest,
  context: InvocationContext,
): Promise<HttpResponseInit> {
  try {
    const organizationId = request.query.get("organizationId");

    if (!organizationId) {
      return { status: 400, body: "organizationId diperlukan." };
    }

    const { resource: settings } = await settingsContainer
      .item(organizationId, organizationId)
      .read();

    if (!settings) {
      return { status: 404, body: "Setting tidak ditemukan." };
    }

    return { jsonBody: settings, status: 200 };
  } catch (error) {
    context.error("Gagal mengambil setting form:", error);
    return { status: 500 };
  }
}

app.http("GetFormSettings", {
  methods: ["GET"],
  authLevel: "anonymous",
  handler: GetFormSettings,
});
