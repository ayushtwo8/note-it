"use client"

import Header from "@/components/header";
import { useSession } from "next-auth/react";

export default function Dashboard() {

    const { data: session } = useSession();


    return <div>
        <Header />
        Dashboard
        <h1>{session?.user?.name}</h1>
    </div>;
}