import type { AppointmentStatus } from "../generated/prisma/enums";
import { prisma } from "../lib/prisma";

export const AppointmentRepository = {
  create: async (data: {
    userId: string;
    serviceId: string;
    slotId: string;
    date: string;
    startTime: string;
    endTime: string;
    status: AppointmentStatus;
  }) => {
    return await prisma.appointment.create({
      data,
    });
  },
  findAppointmentBySlotId: async (slotId: string) => {
    return await prisma.appointment.findUnique({ where: { slotId } });
  },
  findAppointmentsByUserId: async (userId: string) => {
    return await prisma.appointment.findMany({ where: { userId } });
  },
};

// model Appointment {
//   id        String @id @default(uuid())
//   userId    String
//   serviceId String
//   slotId    String @unique

//   date      String  //(YYYY-MM-DD)
//   startTime String  //(HH:MM)
//   endTime   String  //(HH:MM)
//   status    AppointmentStatus

//   user    User    @relation(fields: [userId], references: [id], onDelete: Cascade)
//   service Service @relation(fields: [serviceId], references: [id], onDelete: Cascade)

//   createdAt DateTime @default(now())

//   @@index([userId])
//   @@index([serviceId, date])
// }
