// lib/gcs.ts
import { Storage } from "@google-cloud/storage";

const storage = new Storage({
  projectId: process.env.GCP_PROJECT_ID,
  credentials: {
    client_email: process.env.GCP_CLIENT_EMAIL,
    private_key: process.env.GCP_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  },
});

const BUCKET_NAME = process.env.GCP_BUCKET_NAME!;
const FILE_NAME = "whatsapp-session.json";

interface SessionData {
  [key: string]: unknown;
}

export async function uploadSessionToGCS(session: SessionData): Promise<void> {
  const file = storage.bucket(BUCKET_NAME).file(FILE_NAME);
  await file.save(JSON.stringify(session), {
    resumable: false,
    contentType: "application/json",
    public: false,
  });
}

export async function downloadSessionFromGCS() {
  const file = storage.bucket(BUCKET_NAME).file(FILE_NAME);
  try {
    const contents = await file.download();
    return JSON.parse(contents.toString());
  } catch {
    console.warn("⚠️ No se pudo recuperar sesión desde GCS");
    return null;
  }
}
