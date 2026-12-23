import './workspace.css';
import { Workspace } from '@/src/components/dashboard/Workspace';
import React from "react"
import { getCurrentAdmin } from "@/src/lib/auth";
import { redirect } from "next/navigation";

const layout = async ({ children }: { children: React.ReactNode }) => {
    const admin = await getCurrentAdmin();

    if (!admin) {
        redirect('/api/auth/signin')
    }
    return (
        <Workspace>
            {children}
        </Workspace>
    )
}

export default layout