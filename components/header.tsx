"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { Button } from "./ui/button";
import { useState } from "react";

export default function Header() {
    const [loading, setLoading] = useState(false);
    const { data: session } = useSession();
    const isLoggedIn = !!session;

    

    return <nav className="w-full p-4 border-b border-b-accent-foreground/10 flex items-center justify-between">
        <h1 className="text-2xl font-bold"><a href="/">Note it</a></h1>
        {isLoggedIn ? (
            <Button onClick={() => {signOut({ callbackUrl: "/" }); setLoading(true);}}>{loading ? "Logging out..." : "Logout"}</Button>
        ) : (
            <Button onClick={() => {signIn("github", { callbackUrl: "/dashboard" }); setLoading(true);}}>{loading ? "Logging in..." : "Login"}</Button>
        )}
    </nav>
}