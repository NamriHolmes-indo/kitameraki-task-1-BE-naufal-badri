import { CosmosClient } from "@azure/cosmos";

const connectionString = process.env.CosmosDbConnectionString;

if (!connectionString) {
  throw new Error(
    "CosmosDbConnectionString tidak ditemukan di environment variables.",
  );
}

export const client = new CosmosClient(connectionString);
const databaseId = process.env.COSMOS_DB_NAME || "TaskApp";

export const database = client.database(databaseId);
export const taskContainer = database.container(
  process.env.COSMOS_CONTAINER_NAME || "Tasks",
);
export const settingsContainer = database.container("FormSettings");
