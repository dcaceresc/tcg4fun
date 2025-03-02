import { Button } from "@/components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Cart";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Bienvenido</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Find Opponents</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Search for opponents based on your preferred TCG and format.</p>
            <Link href="/search">
              <Button>Search Now</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Create Alert</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Set up an alert for when opponents are available to play.</p>
            <Link href="/create-alert">
              <Button>Create Alert</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Match History</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">View your past matches and opponent history.</p>
            <Link href="/history">
              <Button>View History</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}