import { Button } from "@/components/ui/button";
import Image from "next/image";

interface AuthLayoutProps {
    children: React.ReactNode;
};

const AuthLayout = ({ children }: AuthLayoutProps) => {
    return (
        <main className="bg-neutral-100 min-h-screen">
            <div className="max-auto max-w-screen-2xl px-4">
                <nav className="flex justify-between items-center">
                    <Image src="/logo.svg" alt="logo" width={56} height={152}></Image>
                    <Button variant="secondary">Sign Up</Button>
                </nav>
                <div className="flex justify-center items-center pt-4 md:pt-14">
                    {children}
                </div>
                
            </div>

            
            
        </main>
    );
};

export default AuthLayout;