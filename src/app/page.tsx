import { Suspense } from "react";
import { connection } from "next/server";
import { PortfolioClient } from "@/components/portfolio-client";
import { getPortfolioData } from "@/lib/portfolio-db";

async function PortfolioLoader() {
  await connection();
  const data = await getPortfolioData();
  return <PortfolioClient data={data} />;
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] font-mono text-xs text-[#6B6863]">
          Loading portfolio...
        </div>
      }
    >
      <PortfolioLoader />
    </Suspense>
  );
}
