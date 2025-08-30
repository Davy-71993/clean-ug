"use client"

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, User, MapPin, MessageSquare, CheckCircle, Hourglass, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { notFound, useParams } from 'next/navigation';

// Mock data - in a real app, you would fetch this from an API
const mockReports = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    location: 'Nakasero Market, near the main entrance',
    description: 'Large pile of uncollected garbage blocking the walkway. It has been there for 3 days, causing a foul smell and attracting pests.',
    photoUrl: 'https://picsum.photos/800/600',
    status: 'Pending',
    date: '2023-10-27T10:00:00Z',
    feedback: '',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    location: 'Acacia Mall, parking lot level 2',
    description: 'Overflowing dustbin, needs immediate attention. Garbage is spilling onto the parking space.',
    photoUrl: 'https://picsum.photos/800/601',
    status: 'In Progress',
    date: '2023-10-26T14:30:00Z',
    feedback: 'Our team is on it. The area should be cleared by tomorrow morning. We appreciate your patience.',
  },
  {
    id: '3',
    name: 'Peter Jones',
    email: 'peter.jones@example.com',
    location: 'Behind Bugolobi Market',
    description: 'Illegal dumping of construction waste in the open field. This includes bricks, cement bags, and other debris.',
    photoUrl: 'https://picsum.photos/800/602',
    status: 'Resolved',
    date: '2023-10-25T08:00:00Z',
    feedback: 'Thank you for your report. The waste has been cleared and the area is now clean. We have also issued a warning to the responsible parties.',
  },
    {
    id: '4',
    name: 'Aisha Ahmed',
    email: 'aisha.ahmed@example.com',
    location: 'Wandegeya, next to the university gate',
    description: 'Street vendors leaving waste on the pavement every evening. This is a recurring problem that needs a permanent solution.',
    photoUrl: 'https://picsum.photos/800/603',
    status: 'Pending',
    date: '2023-10-27T11:00:00Z',
    feedback: 'Thank you for bringing this to our attention. We are investigating the issue and will take appropriate action.',
  },
];

function getStatusInfo(status: string) {
  switch (status) {
    case 'Pending':
      return { variant: 'destructive', icon: AlertTriangle, text: 'Pending Action' };
    case 'In Progress':
      return { variant: 'secondary', icon: Hourglass, text: 'In Progress' };
    case 'Resolved':
      return { variant: 'default', icon: CheckCircle, text: 'Resolved' };
    default:
      return { variant: 'outline', icon: AlertTriangle, text: 'Unknown' };
  }
}

export default function ReportDetailsPage() {
    const params = useParams();
    const reportId = params.id;

    const report = mockReports.find(r => r.id === reportId);

    if (!report) {
        notFound();
    }

    const { variant, icon: StatusIcon, text: statusText } = getStatusInfo(report.status);

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <Button asChild variant="outline">
            <Link href="/dashboard/admin">
              <ArrowLeft className="mr-2" />
              Back to Dashboard
            </Link>
          </Button>
        </header>

        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-3xl font-bold">Report Details</CardTitle>
                        <CardDescription>Report ID: {report.id}</CardDescription>
                    </div>
                    <Badge variant={variant} className="text-sm">
                        <StatusIcon className="mr-2 h-4 w-4" />
                        {statusText}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-8">
                <div>
                    <Image
                        src={report.photoUrl}
                        alt={`Waste at ${report.location}`}
                        width={800}
                        height={600}
                        className="rounded-lg object-cover w-full"
                        data-ai-hint="waste garbage"
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-6 text-sm">
                    <div className="space-y-4">
                        <div className="flex items-start">
                            <MapPin className="mt-1 h-5 w-5 text-muted-foreground mr-3 flex-shrink-0" />
                            <div>
                                <p className="font-semibold">Location</p>
                                <p className="text-muted-foreground">{report.location}</p>
                            </div>
                        </div>
                         <div className="flex items-start">
                            <Calendar className="mt-1 h-5 w-5 text-muted-foreground mr-3 flex-shrink-0" />
                            <div>
                                <p className="font-semibold">Date Reported</p>
                                <p className="text-muted-foreground">{new Date(report.date).toLocaleString()}</p>
                            </div>
                        </div>
                         <div className="flex items-start">
                            <User className="mt-1 h-5 w-5 text-muted-foreground mr-3 flex-shrink-0" />
                            <div>
                                <p className="font-semibold">Reported By</p>
                                <p className="text-muted-foreground">{report.name} ({report.email})</p>
                            </div>
                        </div>
                    </div>
                     <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Description</h4>
                        <p className="text-muted-foreground bg-muted/50 p-4 rounded-md">{report.description}</p>
                    </div>
                </div>

                <Separator />
                
                <div>
                    <h4 className="font-semibold text-lg flex items-center mb-2">
                        <MessageSquare className="h-5 w-5 mr-2" />
                        Feedback from Management
                    </h4>
                    {report.feedback ? (
                        <p className="text-muted-foreground italic bg-green-50 dark:bg-green-950/50 p-4 rounded-md border-l-4 border-primary">
                            {report.feedback}
                        </p>
                    ) : (
                        <p className="text-muted-foreground italic p-4 rounded-md bg-muted/50">
                            No feedback has been provided for this report yet.
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
