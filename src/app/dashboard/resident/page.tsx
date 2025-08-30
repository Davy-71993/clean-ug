import Link from 'next/link';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, Eye } from 'lucide-react';

const mockUserReports = [
  {
    id: '1',
    location: 'Nakasero Market, near the main entrance',
    description: 'Large pile of uncollected garbage blocking the walkway. It has been there for 3 days.',
    photoUrl: 'https://picsum.photos/400/300',
    status: 'Pending',
    date: '2023-10-27T10:00:00Z',
    feedback: 'We have received your report and a team will be dispatched shortly.',
  },
  {
    id: '4',
    location: 'Wandegeya, next to the university gate',
    description: 'Street vendors leaving waste on the pavement every evening.',
    photoUrl: 'https://picsum.photos/400/303',
    status: 'In Progress',
    date: '2023-10-27T11:00:00Z',
    feedback: 'Thank you. We are looking into this recurring issue with the local vendor association.',
  },
];

function getStatusVariant(status: string) {
  switch (status) {
    case 'Pending':
      return 'destructive';
    case 'In Progress':
      return 'secondary';
    case 'Resolved':
      return 'default';
    default:
      return 'outline';
  }
}

export default function ResidentDashboard() {
  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Resident Dashboard</h1>
            <p className="text-muted-foreground">Track the status of your submitted reports.</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/">
              <Home className="mr-2" />
              Back to Home
            </Link>
          </Button>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Your Reports</CardTitle>
            <CardDescription>A list of all reports you have submitted.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Photo</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockUserReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell>
                      <Image
                        src={report.photoUrl}
                        alt={`Waste at ${report.location}`}
                        width={120}
                        height={90}
                        className="rounded-md object-cover"
                        data-ai-hint="waste street"
                      />
                    </TableCell>
                    <TableCell className="font-medium max-w-xs">{report.location}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(report.status)}>{report.status}</Badge>
                    </TableCell>
                    <TableCell>{new Date(report.date).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
