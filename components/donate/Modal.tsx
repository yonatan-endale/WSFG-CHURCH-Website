"use client";

import { useState, useEffect } from "react";
import {
  X,
  CreditCard,
  Smartphone,
  Church,
  Building2,
  Mail,
  Heart,
  Gift,
} from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  donationType: string;
}

export function Modal({ isOpen, onClose, donationType }: ModalProps) {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const renderModalContent = () => {
    const getModalData = () => {
      switch (donationType) {
        case "Online Giving":
          return {
            icon: <CreditCard className="w-8 h-8" />,
            title: "Online Giving",
            description:
              "The easiest and most secure way to give. Set up a one-time or recurring donation.",
            content: [
              { label: "Website", value: "www.church.com/give" },
              { label: "Mobile App", value: "Available on iOS and Android" },
              {
                label: "Payment Methods",
                value: "Credit/Debit cards, Bank account",
              },
              { label: "Frequency", value: "One-time or recurring" },
            ],
          };
        case "Mobile Money":
          return {
            icon: <Smartphone className="w-8 h-8" />,
            title: "Mobile Money",
            description: "Give easily using your mobile money account.",
            content: [
              { label: "MTN Mobile Money", value: "123-456-789" },
              { label: "Airtel Money", value: "987-654-321" },
              { label: "Vodafone Cash", value: "555-123-456" },
              { label: "Reference", value: "Use 'Tithe' or 'Offering'" },
            ],
          };
        case "In-Person Giving":
          return {
            icon: <Church className="w-8 h-8" />,
            title: "In-Person Giving",
            description: "Give during our worship services.",
            content: [
              { label: "Sunday Service", value: "9:00 AM & 11:00 AM" },
              { label: "Wednesday Prayer", value: "6:30 PM" },
              { label: "Method", value: "Cash or Check" },
              { label: "Offering Boxes", value: "Located at church entrances" },
            ],
          };
        case "Bank Transfer":
          return {
            icon: <Building2 className="w-8 h-8" />,
            title: "Bank Transfer",
            description:
              "Transfer your donation directly from your bank account.",
            content: [
              { label: "Bank Name", value: "First National Bank" },
              { label: "Account Number", value: "123456789" },
              { label: "Routing Number", value: "987654321" },
              { label: "Account Name", value: "ወጂ ሰሚት ሙሉ ወንጌል" },
            ],
          };
        case "Mail a Check":
          return {
            icon: <Mail className="w-8 h-8" />,
            title: "Mail a Check",
            description: "Mail your check to our church office.",
            content: [
              {
                label: "Address",
                value: "123 Church Street, City, State 12345",
              },
              { label: "Make Check to", value: "ወጂ ሰሚት ሙሉ ወንጌል" },
              { label: "Memo Line", value: "Tithe/Offering/Special Fund" },
              { label: "Processing Time", value: "5-7 business days" },
            ],
          };
        case "Special Campaigns":
          return {
            icon: <Gift className="w-8 h-8" />,
            title: "Special Campaigns",
            description: "Contribute to our special projects and campaigns.",
            content: [
              {
                label: "Building Fund",
                value: "Help us expand our facilities",
              },
              { label: "Mission Trip", value: "Support our global outreach" },
              {
                label: "Community Outreach",
                value: "Local community programs",
              },
              {
                label: "Youth Ministry",
                value: "Invest in our next generation",
              },
            ],
          };
        case "Other Ways to Give":
          return {
            icon: <Heart className="w-8 h-8" />,
            title: "Other Ways to Give",
            description: "Learn about other ways to support our ministry.",
            content: [
              {
                label: "Stock Donations",
                value: "Donate appreciated securities",
              },
              {
                label: "Planned Giving",
                value: "Include us in your estate planning",
              },
              { label: "In-Kind Donations", value: "Donate goods or services" },
              { label: "Volunteer Time", value: "Give your time and talents" },
            ],
          };
        default:
          return null;
      }
    };

    const data = getModalData();
    if (!data) return null;

    return (
      <div className="space-y-6">
        {/* Icon and Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary">
            {data.icon}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">
              {data.title}
            </h3>
            <p className="text-muted-foreground mt-1">{data.description}</p>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3">
          {data.content.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-start py-2 border-b border-border/50 last:border-0"
            >
              <span className="font-medium text-sm text-muted-foreground">
                {item.label}
              </span>
              <span className="text-sm text-foreground text-right max-w-xs">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="pt-4">
          <button className="w-full py-3 px-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium">
            {donationType === "Online Giving"
              ? "Give Now"
              : donationType === "Special Campaigns"
              ? "View Campaigns"
              : "Learn More"}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-md">
        {/* Modal Content */}
        <div className="relative bg-background rounded-xl shadow-2xl border border-border overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border/50">
            <h2 className="text-lg font-semibold text-foreground truncate pr-2">
              {donationType}
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-muted transition-colors duration-200 flex-shrink-0"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Content */}
          <div className="p-4">{renderModalContent()}</div>
        </div>
      </div>
    </div>
  );
}

// Hook for managing modal state
export function useModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [donationType, setDonationType] = useState("");

  const openModal = (type: string) => {
    setDonationType(type);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setDonationType("");
  };

  return {
    isOpen,
    donationType,
    openModal,
    closeModal,
  };
}
