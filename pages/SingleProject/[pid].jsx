import React from "react";

// Project details are kept as a route placeholder while this page is being
// redesigned. The previous implementation remains available in git history.
export default function SingleProjectDraft() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faebd7] px-6 text-center text-[#3a4156]">
      <div>
        <p className="text-sm uppercase tracking-[0.25em]">Project details</p>
        <h1 className="mt-3 text-3xl font-bold">This page is being updated.</h1>
      </div>
    </main>
  );
}

export async function getStaticPaths() {
  return { paths: [], fallback: "blocking" };
}

export async function getStaticProps() {
  return { props: {} };
}
