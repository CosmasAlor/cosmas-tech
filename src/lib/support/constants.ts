import { SupportStatus } from "@/generated/prisma/enums";

export const HOSTING_ENQUIRY_SUBJECT = "Mikhmon hosting enquiry";

export const supportTicketTransitions: Record<SupportStatus, SupportStatus[]> = {
  [SupportStatus.OPEN]: [
    SupportStatus.ASSIGNED,
    SupportStatus.WAITING_ON_CUSTOMER,
    SupportStatus.RESOLVED,
    SupportStatus.CLOSED,
  ],
  [SupportStatus.ASSIGNED]: [
    SupportStatus.OPEN,
    SupportStatus.WAITING_ON_CUSTOMER,
    SupportStatus.RESOLVED,
    SupportStatus.CLOSED,
  ],
  [SupportStatus.WAITING_ON_CUSTOMER]: [
    SupportStatus.OPEN,
    SupportStatus.ASSIGNED,
    SupportStatus.RESOLVED,
    SupportStatus.CLOSED,
  ],
  [SupportStatus.RESOLVED]: [SupportStatus.CLOSED],
  [SupportStatus.CLOSED]: [],
};
