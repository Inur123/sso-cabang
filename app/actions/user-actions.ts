"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getUsers() {
    return await prisma.user.findMany({
        include: {
            appRoles: {
                include: {
                    appRole: {
                        include: {
                            appClient: true
                        }
                    }
                }
            }
        }
    });
}

export async function assignUserRole(userId: string, appRoleId: string) {
    // Check if already assigned
    const existing = await prisma.userAppRole.findFirst({
        where: { userId, appRoleId }
    });

    if (existing) return;

    await prisma.userAppRole.create({
        data: {
            userId,
            appRoleId
        }
    });

    revalidatePath("/dashboard/users");
}

export async function removeUserRole(assignId: string) {
    await prisma.userAppRole.delete({
        where: { id: assignId }
    });
    revalidatePath("/dashboard/users");
}
