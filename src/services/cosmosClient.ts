import { CosmosClient } from "@azure/cosmos";

const connectionString = process.env.CosmosDbConnectionString;

if (!connectionString) {
  throw new Error(
    "CosmosDbConnectionString tidak ditemukan di environment variables.",
  );
}

export const client = new CosmosClient(connectionString);
export const container = client
  .database(process.env.COSMOS_DB_NAME || "TaskApp")
  .container(process.env.COSMOS_CONTAINER_NAME || "Tasks");
