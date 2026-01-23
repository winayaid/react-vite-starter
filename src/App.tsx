import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import "./App.css"

function App() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Shadcn Card</CardTitle>
          <CardDescription>Simple example component with a header and content.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            This card is powered by the shadcn/ui `card` component. Customize the
            content, spacing, and styles as you like.
          </p>
        </CardContent>
      </Card>
    </main>
  )
}

export default App
