// import Content from "@/sections/Home/Content";
import HomeComponents from "@/sections/Home/HomeComponents";
import { fetchProjects, fetchFolders, fetchLikes } from "@/utils/mongodb";
import Head from "next/head";
import { createContext, useContext } from "react";

export const DataContext = createContext();

// import Image from 'next/image'
// import { Inter } from 'next/font/google'
// import styles from '@/styles/Home.module.css'
// const inter = Inter({ subsets: ['latin'] })

export default function Home({
  setRefValue,
  projects,
  likes,
  folders,
  imageUrl,
  pdf,
  dataDiagnostics,
}) {
  console.log("projects", projects);
  return (
    <DataContext.Provider value={{ folders, pdf }}>
      <Head>
        <title>Sarah&apos;s portfolio</title>
        <link rel="preload" as="image" href="/api/resume-preview" />
      </Head>
      <main>
        <HomeComponents setRefValue={setRefValue} projects={projects} likes={likes} />
      </main>
    </DataContext.Provider>
  );
}

// gs://myportfolio-5ed94.appspot.com/SarahAlDhaferiResume(7).pdf

export async function getServerSideProps() {
  const dataDiagnostics = {};
  const fetchOrEmpty = async (label, fetchData) => {
    try {
      const records = await fetchData();
      dataDiagnostics[label] = `${records.length} documents`;
      return records;
    } catch (error) {
      dataDiagnostics[label] = `query failed (${error.name || "Error"})`;
      console.error(`Failed to load ${label} for the home page:`, error);
      return [];
    }
  };

  const [proJs, likes, folders] = await Promise.all([
    fetchOrEmpty("projects", fetchProjects),
    fetchOrEmpty("likes", fetchLikes),
    fetchOrEmpty("folders", fetchFolders),
  ]);

  if (proJs.length === 0) console.warn('MongoDB collection "projects" returned no documents.');
  if (likes.length === 0) console.warn('MongoDB collection "aboutMeLikes" returned no documents.');
  if (folders.length === 0) console.warn('MongoDB collection "folders" returned no documents.');

  // const pdfRef = ref(storage, "SarahAlDhaferiResume(7).pdf");
  // let pdfUrl = "";

  // try {
  //   pdfUrl = await getDownloadURL(pdfRef);
  // } catch (error) {
  //   console.error("Failed to fetch the PDF URL", error);
  // }

  return {
    props: {
      projects: proJs,
      likes: likes,
      folders: folders,
      ...(process.env.VERCEL_ENV === "preview" ? { dataDiagnostics } : {}),
      // imageUrl,
      // pdf: pdfUrl,
    },
  };
}

export const useData = () => {
  return useContext(DataContext);
};
