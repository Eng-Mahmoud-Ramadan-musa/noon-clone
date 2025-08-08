"use client"
import { graphQLApi } from "./api/graphql-Api";
import Hero from "./components/layout/Hero";
import Navbar from "./components/layout/Navbar";
import Rating from "./components/layout/Rating";
import HomeProducts from "./components/layout/HomeProducts";
import { useEffect, useState } from "react";
import PageLoadingDialog from "./components/ui/PageLoadingDialog";
import { RestApi } from "./api/reset-Api";

export default function Home() {
  const [loading, setLoading] = useState(true)
  const restApi = RestApi()

  // async function getUsers() {
    // setLoading(true); // البداية
// try {
  // const res = await restApi.public.getUsers()
  // console.log(res)
// } catch (error) {
  // console.log(error)
// } finally {
  // setLoading(false)
// }
  // }
// 
  // useEffect(() => {
    // getUsers()
  // }, [])

  return (
    <div className="flex flex-col min-h-screen px-8 gap-16 sm:px-20 font-[family-name:var(--font-geist-sans)]">
        {/* <PageLoadingDialog open={loading} showCloseButton={true} /> */}
        <Hero />
        <Navbar />
        <HomeProducts />
        <Rating />
    </div>
  );
}
