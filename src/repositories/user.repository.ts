import { prisma } from "../lib/prisma";

export const UserRepository = {
  create: async (data: {
    name: string;
    email: string;
    passwordHash: string;
    role?: string;
  }) => {
    return await prisma.user.create({
      data,
    });
  },
  findByEmail: async (email: string) => {
    return await prisma.user.findUnique({ where: { email } });
  },
};
