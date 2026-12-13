import { SignUp } from "@clerk/nextjs"
import { AuthExperience } from "@/components/auth/auth-experience"

export default function SignUpPage() {
  return (
    <AuthExperience>
      <SignUp />
    </AuthExperience>
  )
}
