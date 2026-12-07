import { MongoClient } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB;

const globalForMongo = globalThis;

function serializeDoc(doc) {
  const { _id, ...rest } = doc;
  return JSON.parse(
    JSON.stringify({
      ...rest,
      id: _id ? _id.toString() : doc.id,
    })
  );
}

export async function connectToDatabase() {
  if (globalForMongo._mongoCachedClient && globalForMongo._mongoCachedDb) {
    return {
      client: globalForMongo._mongoCachedClient,
      db: globalForMongo._mongoCachedDb,
    };
  }

  if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
  }

  const client = new MongoClient(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
  });
  await client.connect();

  const db = MONGODB_DB ? client.db(MONGODB_DB) : client.db();

  globalForMongo._mongoCachedClient = client;
  globalForMongo._mongoCachedDb = db;

  return { client, db };
}

export const fetchProjects = async () => {
  const { db } = await connectToDatabase();
  const projectsDocs = await db.collection("projects").find({}).toArray();
  return projectsDocs.map(serializeDoc);
};

export const fetchLikes = async () => {
  const { db } = await connectToDatabase();
  const likesDocs = await db.collection("aboutMeLikes").find({}).toArray();
  return likesDocs.map(serializeDoc);
};

export const updateLikes = async (prevCount, operator) => {
  const { db } = await connectToDatabase();
  const amount = operator === "+" ? 1 : -1;

  await db.collection("aboutMeLikes").updateOne(
    {}, // Updating the first document found, similar to the hardcoded behavior in Firebase
    { $inc: { count: amount } },
    { upsert: true }
  );
};

export const fetchFolders = async () => {
  const { db } = await connectToDatabase();
  const foldersDocs = await db.collection("folders").find({}).toArray();
  return foldersDocs.map(serializeDoc);
};
