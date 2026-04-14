import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { oidcProvider } from "better-auth/plugins";
import { prisma } from "./prisma";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
    },
    plugins: [
        oidcProvider({
            loginPage: "/login",
            // Logic mengirim data Role ke Klien saat login berhasil
            async getAdditionalUserInfoClaim(user, scopes, client) {
                // Cari role user khusus untuk aplikasi yang sedang meminta login
                const roles = await prisma.userAppRole.findMany({
                    where: { 
                        userId: user.id,
                        appRole: {
                            appClient: {
                                clientId: client.clientId
                            }
                        }
                    },
                    include: {
                        appRole: true
                    }
                });
                
                return {
                    roles: roles.map((r: any) => r.appRole.roleName),
                    isSuperAdmin: (user as any).isSuperAdmin || false
                };
            }
        })
    ],
    // Better Auth needs a secret, we'll get it from env
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL,
});
