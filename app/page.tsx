import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <Card className="rounded-3xl shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl">UniFlow</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm opacity-70">
              Home di test (messa a posto per far buildare). ✅
            </p>
            <Button className="rounded-2xl">Vai</Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
