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
import Image from "next/image";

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
const ImageHeader = ({ src, alt }: { src: string; alt: string }) => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-100 dark:from-neutral-900 dark:to-neutral-800 to-neutral-200 overflow-hidden">
    <Image
      src={src}
      alt={alt}
      width={300}
      height={200}
      className="w-full h-full object-contain p-4"
    />
  </div>
);

const FullHeightImageHeader = ({ src, alt }: { src: string; alt: string }) => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-100 dark:from-neutral-900 dark:to-neutral-800 to-neutral-200 overflow-hidden">
    <Image
      src={src}
      alt={alt}
      width={300}
      height={200}
      className="w-full h-full object-contain"
    />
  </div>
);
const items = [
  {
    title: "Online Giving",
    description: "The easiest and most secure way to give. Set up a one-time or recurring donation.",
    header: <ImageHeader src="/donations/online.webp" alt="Online Giving" />,
    icon: <CreditCard className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Mobile Money",
    description: "Give easily using your mobile money account.",
    header: <ImageHeader src="/donations/mobile.webp" alt="Mobile Money" />,
    icon: <Smartphone className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "In-Person Giving",
    description: "Give during our worship services.",
    header: <FullHeightImageHeader src="/donations/in_person.webp" alt="In-Person Giving" />,
    icon: <Church className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Bank Transfer",
    description:
      "Transfer your donation directly from your bank account.",
    header: <FullHeightImageHeader src="/donations/bank.webp" alt="Bank Transfer" />,
    icon: <Building2 className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Mail a Check",
    description: "Mail your check to our church office.",
    header: <FullHeightImageHeader src="/donations/enevelope.webp" alt="Mail a Check" />,
    icon: <Mail className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Special Campaigns",
    description: "Contribute to our special projects and campaigns.",
    header: <ImageHeader src="/donations/promotion.webp" alt="Special Campaigns" />,
    icon: <Gift className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Other Ways to Give",
    description:
      "Learn about other ways to support our ministry.",
    header: <ImageHeader src="/donations/promotion.webp" alt="Other Ways to Give" />,
    icon: <Heart className="h-4 w-4 text-neutral-500" />,
  },
];
