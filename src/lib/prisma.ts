import { PrismaClient } from "../../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Prisma 7 : on passe un adaptateur PostgreSQL avec l'URL de la base (.env)
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

// Un seul client Prisma partagé (évite trop de connexions en développement)
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
