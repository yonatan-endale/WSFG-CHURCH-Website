"use client";

import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import {
  CreditCard,
  Smartphone,
  Church,
  Building2,
  Mail,
  Gift,
  Heart,
} from "lucide-react";
import { Modal, useModal } from "./Modal";

export function DonateInfo() {
  const { isOpen, donationType, openModal, closeModal } = useModal();

  return (
    <>
      <BentoGrid className="max-w-6xl mx-auto">
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={item.header}
            icon={item.icon}
            className={i === 3 || i === 6 ? "md:col-span-2" : ""}
            onClick={() => openModal(item.title)}
          />
        ))}
      </BentoGrid>
      
      <Modal 
        isOpen={isOpen} 
        onClose={closeModal} 
        donationType={donationType}
      />
    </>
  );
}
const Skeleton = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100"></div>
);
const items = [
  {
    title: "Online Giving",
    description: "The easiest and most secure way to give. Set up a one-time or recurring donation.",
    header: <Skeleton />,
    icon: <CreditCard className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Mobile Money",
    description: "Give easily using your mobile money account.",
    header: <Skeleton />,
    icon: <Smartphone className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "In-Person Giving",
    description: "Give during our worship services.",
    header: <Skeleton />,
    icon: <Church className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Bank Transfer",
    description:
      "Transfer your donation directly from your bank account.",
    header: <Skeleton />,
    icon: <Building2 className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Mail a Check",
    description: "Mail your check to our church office.",
    header: <Skeleton />,
    icon: <Mail className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Special Campaigns",
    description: "Contribute to our special projects and campaigns.",
    header: <Skeleton />,
    icon: <Gift className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Other Ways to Give",
    description:
      "Learn about other ways to support our ministry.",
    header: <Skeleton />,
    icon: <Heart className="h-4 w-4 text-neutral-500" />,
  },
];
