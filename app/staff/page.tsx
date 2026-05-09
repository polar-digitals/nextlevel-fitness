"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import StaffPage from "../components/StaffPortal";
export default function StaffRoute() {
  const router = useRouter();
  const [logo, setLogo] = useState("/logo.svg");

  

  return (
    <StaffPage
      onClose={() => router.push("/")}
      brand={{
        logoSrc: logo,
        brandNameNode: "NEXT-LEVEL FITNESS",
        brandTitle: "Next-Level Fitness",
      }}
    />
  );
}
