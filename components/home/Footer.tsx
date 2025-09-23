import { Input } from "@/components/ui/input";
import { ArrowUp } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-white px-4">
      <div className="max-w-7xl mx-auto py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-black">Quick Links:</h3>
            <div className="space-y-3">
              <a href="#" className="block text-black hover:text-church-primary transition-colors">Home</a>
              <a href="#" className="block text-black hover:text-church-primary transition-colors">About</a>
              <a href="#" className="block text-black hover:text-church-primary transition-colors">Services</a>
              <a href="#" className="block text-black hover:text-church-primary transition-colors">Sermons</a>
              <a href="#" className="block text-black hover:text-church-primary transition-colors">Donate</a>
              <a href="#" className="block text-black hover:text-church-primary transition-colors">Contacts</a>
              <a href="#" className="block text-black hover:text-church-primary transition-colors">Careers</a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-black">Services:</h3>
            <div className="space-y-3">
              <a href="#" className="block text-black hover:text-church-primary transition-colors">Youth Fellowship</a>
              <a href="#" className="block text-black hover:text-church-primary transition-colors">Sunday Service</a>
              <a href="#" className="block text-black hover:text-church-primary transition-colors">Marriage Counseling</a>
              <a href="#" className="block text-black hover:text-church-primary transition-colors">Children Ministry</a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-black">Contact:</h3>
            <div className="space-y-3">
              <p className="text-black">Addis Ababa, Ethiopia</p>
              <a href="tel:+251111234567" className="block text-black hover:text-church-primary transition-colors">+251 11 123 4567</a>
              <a href="mailto:info@maamkc.org" className="block text-black hover:text-church-primary transition-colors">info@maamkc.org</a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-black">Subscribe to our news and updates</h3>
            <form className="space-y-4">
              <Input 
                placeholder="Your email here" 
                type="email"
                className="border-0 border-b border-black/20 rounded-none bg-transparent px-0"
              />
              <p className="text-sm text-gray-600">
                By signing up, you agree to our <a href="#" className="underline">Privacy Policy.</a> We respect
                your data. Unsubscribe anytime.
              </p>
            </form>
            
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-black">Follow us on:</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 border border-church-primary rounded-full flex items-center justify-center">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.6631C24 6.03609 18.627 0.663086 12 0.663086C5.373 0.663086 0 6.03609 0 12.6631C0 18.6531 4.388 23.6171 10.125 24.5171V16.1321H7.078V12.6621H10.125V10.0201C10.125 7.01309 11.917 5.35109 14.658 5.35109C15.97 5.35109 17.344 5.58609 17.344 5.58609V8.53909H15.83C14.339 8.53909 13.874 9.46409 13.874 10.4131V12.6631H17.202L16.67 16.1331H13.874V24.5181C19.612 23.6171 24 18.6521 24 12.6631Z"/>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 border border-church-primary rounded-full flex items-center justify-center">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.2439 2.83984H21.5519L14.3249 11.0998L22.8269 22.3398H16.1699L10.9559 15.5228L4.98991 22.3398H1.67991L9.40991 13.5048L1.25391 2.83984H8.07991L12.7929 9.07084L18.2439 2.83984ZM17.0829 20.3598H18.9159L7.08391 4.71584H5.11691L17.0829 20.3598Z"/>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 border border-church-primary rounded-full flex items-center justify-center">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.75284C15.204 2.75284 15.584 2.76484 16.85 2.82284C20.102 2.97084 21.621 4.51384 21.769 7.74184C21.827 9.00684 21.838 9.38684 21.838 12.5908C21.838 15.7958 21.826 16.1748 21.769 17.4398C21.62 20.6648 20.105 22.2108 16.85 22.3588C15.584 22.4168 15.206 22.4288 12 22.4288C8.796 22.4288 8.416 22.4168 7.151 22.3588C3.891 22.2098 2.38 20.6598 2.232 17.4388C2.174 16.1738 2.162 15.7948 2.162 12.5898C2.162 9.38584 2.175 9.00684 2.232 7.74084C2.381 4.51384 3.896 2.96984 7.151 2.82184C8.417 2.76484 8.796 2.75284 12 2.75284ZM12 0.589844C8.741 0.589844 8.333 0.603844 7.053 0.661844C2.695 0.861844 0.273 3.27984 0.073 7.64184C0.014 8.92284 0 9.33084 0 12.5898C0 15.8488 0.014 16.2578 0.072 17.5378C0.272 21.8958 2.69 24.3178 7.052 24.5178C8.333 24.5758 8.741 24.5898 12 24.5898C15.259 24.5898 15.668 24.5758 16.948 24.5178C21.302 24.3178 23.73 21.8998 23.927 17.5378C23.986 16.2578 24 15.8488 24 12.5898C24 9.33084 23.986 8.92284 23.928 7.64284C23.732 3.28884 21.311 0.862844 16.949 0.662844C15.668 0.603844 15.259 0.589844 12 0.589844ZM12 6.42784C8.597 6.42784 5.838 9.18684 5.838 12.5898C5.838 15.9928 8.597 18.7528 12 18.7528C15.403 18.7528 18.162 15.9938 18.162 12.5898C18.162 9.18684 15.403 6.42784 12 6.42784ZM12 16.5898C9.791 16.5898 8 14.7998 8 12.5898C8 10.3808 9.791 8.58984 12 8.58984C14.209 8.58984 16 10.3808 16 12.5898C16 14.7998 14.209 16.5898 12 16.5898ZM18.406 4.74484C17.61 4.74484 16.965 5.38984 16.965 6.18484C16.965 6.97984 17.61 7.62484 18.406 7.62484C19.201 7.62484 19.845 6.97984 19.845 6.18484C19.845 5.38984 19.201 4.74484 18.406 4.74484Z"/>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 border border-church-primary rounded-full flex items-center justify-center">
                  <span className="sr-only">YouTube</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.77577C23.3624 6.26504 23.095 5.7989 22.7226 5.42403C22.3502 5.04916 21.8858 4.77871 21.376 4.63977C19.505 4.13477 12 4.13477 12 4.13477C12 4.13477 4.495 4.13477 2.623 4.63977C2.11341 4.77895 1.64929 5.0495 1.27708 5.42435C0.904861 5.7992 0.637591 6.26521 0.502 6.77577C0 8.65977 0 12.5898 0 12.5898C0 12.5898 0 16.5198 0.502 18.4038C0.637586 18.9145 0.904975 19.3806 1.27739 19.7555C1.64981 20.1304 2.11418 20.4008 2.624 20.5398C4.495 21.0448 12 21.0448 12 21.0448C12 21.0448 19.505 21.0448 21.377 20.5398C21.8869 20.4009 22.3513 20.1305 22.7237 19.7556C23.0961 19.3807 23.3635 18.9145 23.499 18.4038C24 16.5198 24 12.5898 24 12.5898C24 12.5898 24 8.65977 23.498 6.77577ZM9.545 16.1578V9.02177L15.818 12.5898L9.545 16.1578Z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-8 mb-4 md:mb-0">
            <Image 
              src="https://api.builder.io/api/v1/image/assets/TEMP/b6b9287db7655fcd660c12120ddb473a9a4f89fe?width=324" 
              alt="MAAMKC Logo" 
              width={324}
              height={48}
              className="h-12"
            />
            <p className="text-black/40 text-sm">© 2025 MAAMKC. All rights reserved</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-2 h-2 bg-black rounded-full"></div>
            <a href="#" className="text-black hover:text-church-primary transition-colors">Privacy Policy</a>
            <button className="w-12 h-12 bg-church-secondary rounded-full flex items-center justify-center">
              <ArrowUp className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}