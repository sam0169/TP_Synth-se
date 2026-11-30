import { PrismaClient } from "../../generated/prisma/client";

// Un seul client Prisma partagé (évite trop de connexions en développement)
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
