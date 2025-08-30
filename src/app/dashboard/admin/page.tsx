"use client"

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
import { Home, BarChart, LineChart, PieChart, AlertTriangle, CheckCircle, Hourglass, MessageSquare } from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart as RechartsBarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Line, LineChart as RechartsLineChart } from "recharts"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import React from 'react';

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
    feedback: '',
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
    feedback: 'Our team is on it. The area should be cleared by tomorrow morning.',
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
    feedback: 'Thank you for your report. The waste has been cleared and the area is now clean.',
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
    feedback: '',
  },
];

const reportsByDay = [
    { date: "Oct 24", count: 1 },
    { date: "Oct 25", count: 2 },
    { date: "Oct 26", count: 1 },
    { date: "Oct 27", count: 3 },
    { date: "Oct 28", count: 5 },
    { date: "Oct 29", count: 4 },
    { date: "Oct 30", count: 6 },
]

const statusCounts = {
  pending: mockReports.filter(r => r.status === 'Pending').length,
  inProgress: mockReports.filter(r => r.status === 'In Progress').length,
  resolved: mockReports.filter(r => r.status === 'Resolved').length,
}

const reportStatusData = [
  { status: "Pending", count: statusCounts.pending, fill: "hsl(var(--destructive))" },
  { status: "In Progress", count: statusCounts.inProgress, fill: "hsl(var(--secondary-foreground))" },
  { status: "Resolved", count: statusCounts.resolved, fill: "hsl(var(--primary))" },
]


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

function FeedbackModal({ report, onFeedbackSubmit }: { report: typeof mockReports[0], onFeedbackSubmit: (reportId: string, feedback: string) => void }) {
    const [feedback, setFeedback] = React.useState(report.feedback || '');
    const [isOpen, setIsOpen] = React.useState(false);

    const handleSubmit = () => {
        onFeedbackSubmit(report.id, feedback);
        setIsOpen(false);
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon">
                    <MessageSquare className="h-4 w-4" />
                    <span className="sr-only">Provide Feedback</span>
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Feedback for Report #{report.id}</DialogTitle>
                    <DialogDescription>
                        Provide feedback to {report.name} regarding their report about "{report.location}".
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    <Textarea 
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Type your feedback here..."
                        rows={5}
                    />
                </div>
                <DialogFooter>
                    <Button onClick={handleSubmit}>Submit Feedback</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function AdminDashboard() {
  const [reports, setReports] = React.useState(mockReports);

  const handleFeedbackSubmit = (reportId: string, feedback: string) => {
    setReports(prevReports => 
        prevReports.map(report => 
            report.id === reportId ? { ...report, feedback } : report
        )
    );
  };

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

        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Reports</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{statusCounts.pending}</div>
                    <p className="text-xs text-muted-foreground">Reports needing immediate attention.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">In Progress Reports</CardTitle>
                    <Hourglass className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{statusCounts.inProgress}</div>
                    <p className="text-xs text-muted-foreground">Reports currently being actioned.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Resolved Reports</CardTitle>
                    <CheckCircle className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{statusCounts.resolved}</div>
                    <p className="text-xs text-muted-foreground">Successfully resolved reports.</p>
                </CardContent>
            </Card>
        </section>

        <section className="grid gap-6 md:grid-cols-2 mb-8">
            <Card>
                <CardHeader>
                    <CardTitle>Reports by Status</CardTitle>
                    <CardDescription>Distribution of reports across different statuses.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={{}} className="h-64 w-full">
                         <RechartsBarChart data={reportStatusData} accessibilityLayer>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="status" tickLine={false} tickMargin={10} axisLine={false} />
                            <YAxis />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                            <Bar dataKey="count" radius={8} />
                        </RechartsBarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Daily Report Volume</CardTitle>
                    <CardDescription>Number of new reports submitted per day.</CardDescription>
                </CardHeader>
                <CardContent>
                   <ChartContainer config={{}} className="h-64 w-full">
                        <RechartsLineChart data={reportsByDay} accessibilityLayer>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} />
                            <YAxis />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                            <Line type="monotone" dataKey="count" stroke="hsl(var(--primary))" strokeWidth={2} dot={true} />
                        </RechartsLineChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </section>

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
                  <TableHead>Feedback</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((report) => (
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
                    <TableCell className="text-muted-foreground max-w-xs">{report.feedback || 'N/A'}</TableCell>
                    <TableCell className="text-right">
                        <FeedbackModal report={report} onFeedbackSubmit={handleFeedbackSubmit} />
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
