"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import crypto from "crypto";

export async function createAppClient(formData: FormData) {
    const name = formData.get("name") as string;
    const baseUrl = formData.get("baseUrl") as string;
    const clientId = formData.get("clientId") as string;
    
    // Generate secure random secret
    const clientSecret = crypto.randomBytes(32).toString("hex");

    await prisma.appClient.create({
        data: {
            name,
            baseUrl,
            clientId,
            clientSecret,
            redirectUris: [baseUrl + "/api/auth/callback/better-auth"],
        }
    });

    revalidatePath("/dashboard/apps");
}

export async function deleteAppClient(id: string) {
    await prisma.appClient.delete({
        where: { id }
    });
    revalidatePath("/dashboard/apps");
}

export async function getAppClients() {
    return await prisma.appClient.findMany({
        include: {
            _count: {
                select: { availableRoles: true }
            }
        }
    });
}
