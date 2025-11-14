import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CheckEmailPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-light-gray to-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-2">
            <div className="w-10 h-10 bg-primary-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <span className="text-2xl font-bold text-foreground">
              RepurposeAI
            </span>
          </Link>
          <p className="text-text-gray mt-2">AI Content Repurposer</p>
        </div> */}

        <div className="text-center mb-8">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-blue rounded-lg flex items-center justify-center">
              <Image
                src="https://res.cloudinary.com/dh9eruuou/image/upload/v1762008110/Cool_Blues_and_Greens_Logo_for_RepurposeAI_oeuyak.png"
                alt="RepurposeAI"
                width={100}
                height={100}
              />
            </div>
            <span className="text-xl font-bold text-foreground">
              RepurposeAI
            </span>
          </Link>
          <p className="text-text-gray mt-2">AI Content Repurposer</p>
        </div>

        <Card className="border-border-gray shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-primary-blue/10 rounded-full flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-primary-blue" />
            </div>
            <CardTitle className="text-2xl">Check your email</CardTitle>
            <CardDescription>
              We've sent you a confirmation link to complete your registration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center">
              Please check your email and click the confirmation link to
              activate your account. You can close this tab once you've
              confirmed your email.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
