"use client";

import { Button } from "@/components/ui/button";
import { ChevronDown, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <svg width="127" height="34" viewBox="0 0 127 34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.5073 0.595754C11.6317 0.879459 10.6501 2.56338 10.0134 4.85132C9.78792 5.66582 9.31702 7.88055 9.17773 8.78658C9.09814 9.31737 8.87264 11.285 8.77315 12.3558C8.3752 16.7394 8.68029 22.1115 9.57568 26.4495C10.1129 29.0394 11.0945 31.4738 11.9103 32.2425C13.27 33.5329 14.6428 31.8489 15.6577 27.6392C16.0755 25.9278 16.5398 22.7704 16.6127 21.2055C16.6261 21.0225 16.6459 23.5209 16.6658 26.7698L16.6989 32.6726L17.1632 32.6452C19.4913 32.5262 21.5672 29.2774 22.6881 24.0242C23.5967 19.7413 23.6564 14.1861 22.8341 9.75666C22.4759 7.79818 21.7794 5.54685 21.0963 4.11917C20.904 3.7165 20.506 3.05758 20.2141 2.6549C19.3453 1.44687 18.4764 0.842851 17.3821 0.687271C17.0505 0.641512 16.752 0.623211 16.7189 0.650665C16.6924 0.678121 16.6592 3.32298 16.6592 6.52609C16.6526 11.7609 16.6393 12.2551 16.5663 11.349C16.3872 9.25331 15.9627 6.62675 15.5316 4.96114C15.1138 3.35043 14.7225 2.39865 14.1454 1.59329C13.5021 0.696423 13.0445 0.421871 12.5073 0.595754Z" fill="url(#paint0_linear_2002_60)"/>
            <path d="M5.57789 4.31964C5.3126 4.39285 4.81517 5.17072 4.55652 5.91199C3.82697 8.04428 3.4025 11.4578 3.33618 15.6949C3.26323 20.3164 3.63464 24.3888 4.36418 26.9237C4.82845 28.5619 5.3126 29.3306 5.8896 29.3306C6.83802 29.3306 7.69358 26.4661 8.06499 22.0094C8.22416 20.051 8.26395 14.6058 8.13131 12.4736C7.88592 8.62082 7.37524 5.99435 6.64569 4.87787C6.30081 4.34709 6.02888 4.20066 5.57789 4.31964Z" fill="url(#paint1_linear_2002_60)"/>
            <path d="M1.32902 9.5168C1.17337 9.55938 0.881547 10.0117 0.729796 10.4428C0.301781 11.6827 0.052754 13.6676 0.0138436 16.1316C-0.028958 18.8189 0.188941 21.1871 0.616956 22.6612C0.889329 23.6137 1.17337 24.0608 1.5119 24.0608C2.06831 24.0608 2.57026 22.395 2.78816 19.8034C2.88155 18.6646 2.90489 15.4983 2.82707 14.2583C2.6831 12.018 2.3835 10.4907 1.95548 9.84141C1.75314 9.53276 1.59361 9.44761 1.32902 9.5168Z" fill="url(#paint2_linear_2002_60)"/>
            <path d="M23.8086 16.7941V29.2401H23.9943C24.6044 29.2401 25.5065 28.6727 26.1366 27.8765C28.0399 25.5064 29.1874 20.3083 28.9287 15.2475C28.6635 10.1959 27.2971 6.20589 25.3871 4.89724C24.9096 4.57693 24.3127 4.34814 23.928 4.34814C23.8152 4.34814 23.8086 4.9979 23.8086 16.7941Z" fill="url(#paint3_linear_2002_60)"/>
            <path d="M29.4025 13.1523C29.4293 14.3695 29.4496 16.8861 29.4496 18.753L29.4563 22.1482L29.5977 21.9194C29.8264 21.5442 30.2302 20.2813 30.385 19.4485C30.5668 18.4235 30.6878 16.6664 30.6273 15.6964C30.5331 14.0034 30.1899 12.3835 29.7188 11.3587C29.3688 10.6174 29.3553 10.7088 29.4025 13.1523Z" fill="url(#paint4_linear_2002_60)"/>
            <path d="M120.715 21.7121C120.715 24.1391 122.009 25.7178 124.229 25.7178C125.005 25.7178 125.781 25.4351 126.32 24.9874V23.5736C125.803 24.0449 125.092 24.3512 124.337 24.3512C122.957 24.3512 122.052 23.3615 122.052 21.665V18.5076L120.715 18.5311V21.7121Z" fill="black"/>
            <path d="M118.494 15.3498H120.715H122.051H126.32V14.0302H122.051V10.9906H120.715V14.0302H118.494V15.3498Z" fill="black"/>
            <defs>
              <linearGradient id="paint0_linear_2002_60" x1="16.007" y1="0.546386" x2="16.007" y2="32.6726" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E3F5FF"/>
                <stop offset="1" stopColor="#A9C5DB"/>
              </linearGradient>
              <linearGradient id="paint1_linear_2002_60" x1="5.76915" y1="4.28089" x2="5.76915" y2="29.3306" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E3F5FF"/>
                <stop offset="1" stopColor="#A9C5DB"/>
              </linearGradient>
              <linearGradient id="paint2_linear_2002_60" x1="1.44123" y1="9.49426" x2="1.44123" y2="24.0608" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E3F5FF"/>
                <stop offset="1" stopColor="#A9C5DB"/>
              </linearGradient>
              <linearGradient id="paint3_linear_2002_60" x1="26.3867" y1="4.34814" x2="26.3867" y2="29.2401" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E3F5FF"/>
                <stop offset="1" stopColor="#A9C5DB"/>
              </linearGradient>
              <linearGradient id="paint4_linear_2002_60" x1="30.013" y1="10.951" x2="30.013" y2="22.1482" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E3F5FF"/>
                <stop offset="1" stopColor="#A9C5DB"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-14">
          <a href="#" className="text-black hover:text-church-primary transition-colors">Home</a>
          <div className="flex items-center space-x-2">
            <a href="#" className="text-black hover:text-church-primary transition-colors">About</a>
            <ChevronDown className="w-4 h-4 text-black" />
          </div>
          <div className="flex items-center space-x-2">
            <a href="#" className="text-black hover:text-church-primary transition-colors">Services</a>
            <ChevronDown className="w-4 h-4 text-black" />
          </div>
          <div className="flex items-center space-x-2">
            <a href="#" className="text-black hover:text-church-primary transition-colors">Sermons</a>
            <ChevronDown className="w-4 h-4 text-black" />
          </div>
          <a href="#" className="text-black hover:text-church-primary transition-colors">For Startups</a>
        </nav>

        {/* CTA */}
        <div className="flex items-center space-x-4">
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
          <Button className="bg-church-light text-black hover:bg-gray-200 rounded-full px-6">
            Let&apos;s chat 👋
          </Button>
        </div>
      </div>
    </header>
  );
}