import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { zodResolver } from "@hookform/resolvers/zod"
import "./App.css"
import { useForm } from "react-hook-form"
import { z } from "zod"

const formSchema = z.object({
  fullName: z.string().min(2, "Please enter at least 2 characters."),
  email: z.string().email("Enter a valid email address."),
})

type FormValues = z.infer<typeof formSchema>

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
    },
  })

  const onSubmit = async (values: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600))
    // eslint-disable-next-line no-console
    console.log("Submitted values:", values)
    reset()
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Sign up for updates</CardTitle>
          <CardDescription>React Hook Form with Zod validation.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <label className="block space-y-2 text-sm">
              <span className="font-medium">Full name</span>
              <input
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="Ada Lovelace"
                {...register("fullName")}
              />
              {errors.fullName ? (
                <span className="text-xs text-destructive">{errors.fullName.message}</span>
              ) : null}
            </label>

            <label className="block space-y-2 text-sm">
              <span className="font-medium">Email</span>
              <input
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="ada@example.com"
                type="email"
                {...register("email")}
              />
              {errors.email ? (
                <span className="text-xs text-destructive">{errors.email.message}</span>
              ) : null}
            </label>

            <button
              className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? "Submitting..." : "Create account"}
            </button>
            {isSubmitSuccessful ? (
              <p className="text-xs text-muted-foreground">
                Thanks! Check the console to see submitted values.
              </p>
            ) : null}
          </form>
        </CardContent>
      </Card>
    </main>
  )
}

export default App
