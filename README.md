# ⚙️ Kitameraki Task Manager - Backend (Azure Functions)

Repositori ini berisi logika serverless backend untuk aplikasi Task Manager, dibangun menggunakan **Azure Functions v4**, **TypeScript**, dan terintegrasi dengan **Azure Cosmos DB**.

## 🛠 Teknologi & Prasyarat

- **Runtime:** Node.js v18+
- **Tooling:** [Azure Functions Core Tools v4](https://learn.microsoft.com/en-us/azure/azure-functions/functions-run-local)
- **Language:** TypeScript
- **Storage Emulator:** [Azurite](https://github.com/Azure/Azurite) (Wajib untuk AzureWebJobsStorage)
- **Database:** Azure Cosmos DB Emulator

---

## 💾 Instalasi Azure Cosmos DB Emulator

Untuk menjalankan backend ini di lingkungan lokal, kamu wajib menginstal emulator database:

1. **Download & Install:**
   Unduh [Azure Cosmos DB Emulator](https://aka.ms/cosmosdb-emulator) dan instal di Windows kamu.
2. **Jalankan Emulator:**
   Buka aplikasi "Azure Cosmos DB Emulator". Tunggu hingga ikon di system tray berubah menjadi hijau dan halaman "Data Explorer" terbuka di browser.
3. **Konfigurasi Database:**
   Di halaman Data Explorer, buat struktur berikut:
   - **Database ID:** `TaskApp`
   - **Container ID:** `Tasks`
   - **Partition Key:** `/organizationId` (Penting: Case Sensitive)

---

## 🚀 Persiapan & Menjalankan Backend

### 1. Konfigurasi File `local.settings.json`

Buat file `local.settings.json` di folder root backend dan masukkan konfigurasi berikut:

```json
{
  "IsEncrypted": false,
  "Values": {
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    "FUNCTIONS_WORKER_RUNTIME": "node",
    "CosmosDbConnectionString": "COPASKAN DISINI SESUAI DENGAN MILIK ANDA",
    "COSMOS_DB_NAME": "TaskApp",
    "COSMOS_CONTAINER_NAME": "Tasks",
    "NODE_TLS_REJECT_UNAUTHORIZED": "0"
  },
  "Host": {
    "CORS": "http://localhost:5173",
    "CORSCredentials": true
  }
}
```
