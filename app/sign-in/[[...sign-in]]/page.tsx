import { SignIn } from "@clerk/nextjs"
import { AuthExperience } from "@/components/auth/auth-experience"

export default function SignInPage() {
  return (
    <AuthExperience>
      <SignIn />
    </AuthExperience>
  )
}
