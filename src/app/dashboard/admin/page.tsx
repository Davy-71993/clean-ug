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
import { Home } from 'lucide-react';

const mockReports = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    location: 'Nakasero Market, near the main entrance',
    description: 'Large pile of uncollected garbage blocking the walkway. It has been there for 3 days.',
    photoUrl: 'https://picsum.photos/400/300',
    status: 'Pending',
    date: '2023-10-27T10:00:00Z',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    location: 'Acacia Mall, parking lot level 2',
    description: 'Overflowing dustbin, needs immediate attention.',
    photoUrl: 'https://picsum.photos/400/301',
    status: 'In Progress',
    date: '2023-10-26T14:30:00Z',
  },
  {
    id: '3',
    name: 'Peter Jones',
    email: 'peter.jones@example.com',
    location: 'Behind Bugolobi Market',
    description: 'Illegal dumping of construction waste in the open field.',
    photoUrl: 'https://picsum.photos/400/302',
    status: 'Resolved',
    date: '2023-10-25T08:00:00Z',
  },
    {
    id: '4',
    name: 'Aisha Ahmed',
    email: 'aisha.ahmed@example.com',
    location: 'Wandegeya, next to the university gate',
    description: 'Street vendors leaving waste on the pavement every evening.',
    photoUrl: 'https://picsum.photos/400/303',
    status: 'Pending',
    date: '2023-10-27T11:00:00Z',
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

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground">Manage and track all waste disposal reports.</p>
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
            <CardTitle>All Reports</CardTitle>
            <CardDescription>A list of all reports submitted by residents.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Photo</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Reporter</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell>
                      <Image
                        src={report.photoUrl}
                        alt={`Waste at ${report.location}`}
                        width={120}
                        height={90}
                        className="rounded-md object-cover"
                        data-ai-hint="waste garbage"
                      />
                    </TableCell>
                    <TableCell className="font-medium max-w-xs">{report.location}</TableCell>
                    <TableCell className="text-muted-foreground max-w-sm">{report.description}</TableCell>
                    <TableCell>
                        <div className="font-medium">{report.name}</div>
                        <div className="text-sm text-muted-foreground">{report.email}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(report.status)}>{report.status}</Badge>
                    </TableCell>
                    <TableCell>{new Date(report.date).toLocaleDateString()}</TableCell>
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
