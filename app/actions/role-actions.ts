"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createRoleDefinition(formData: FormData) {
    const appClientId = formData.get("appClientId") as string;
    const roleName = formData.get("roleName") as string;
    const description = formData.get("description") as string;

    await prisma.appRoleDefinition.create({
        data: {
            appClientId,
            roleName,
            description,
        }
    });

    revalidatePath("/dashboard/roles");
}

export async function deleteRoleDefinition(id: string) {
    await prisma.appRoleDefinition.delete({
        where: { id }
    });
    revalidatePath("/dashboard/roles");
}

export async function getRolesByApp() {
    return await prisma.appClient.findMany({
        include: {
            availableRoles: true
        }
    });
}
