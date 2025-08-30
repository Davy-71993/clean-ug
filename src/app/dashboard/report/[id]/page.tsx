
"use client"

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, User, MapPin, MessageSquare, CheckCircle, Hourglass, AlertTriangle, Send } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { notFound, useParams } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import React from 'react';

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
    feedback: [],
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
    feedback: [
      { author: 'Admin', message: 'Our team is on it. The area should be cleared by tomorrow morning. We appreciate your patience.', timestamp: '2023-10-26T15:00:00Z', authorType: 'admin' },
      { author: 'Jane Smith', message: 'Thank you for the quick response!', timestamp: '2023-10-26T15:05:00Z', authorType: 'resident' },
    ],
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
    feedback: [
        { author: 'Admin', message: 'Thank you for your report. The waste has been cleared and the area is now clean. We have also issued a warning to the responsible parties.', timestamp: '2023-10-25T09:00:00Z', authorType: 'admin' }
    ],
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
    feedback: [
        { author: 'Admin', message: 'Thank you for bringing this to our attention. We are investigating the issue and will take appropriate action.', timestamp: '2023-10-27T11:30:00Z', authorType: 'admin' }
    ],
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
    const [newComment, setNewComment] = React.useState('');
    const [formattedDate, setFormattedDate] = React.useState('');
    const report = mockReports.find(r => r.id === reportId);

    React.useEffect(() => {
        if (report) {
            setFormattedDate(new Date(report.date).toLocaleString());
        }
    }, [report]);

    if (!report) {
        notFound();
    }
    
    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!newComment.trim()) return;
        
        // In a real app, you would send this to the server
        console.log("New comment:", newComment);
        
        // For now, we just log it and clear the input
        setNewComment('');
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
                                <p className="text-muted-foreground">{formattedDate || 'Loading...'}</p>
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
                    <h4 className="font-semibold text-lg flex items-center mb-4">
                        <MessageSquare className="h-5 w-5 mr-2" />
                        Discussion
                    </h4>
                    <div className="space-y-6">
                        {report.feedback.length > 0 ? (
                            report.feedback.map((comment, index) => (
                                <div key={index} className={`flex items-start gap-4 ${comment.authorType === 'admin' ? 'justify-start' : 'justify-end'}`}>
                                    {comment.authorType === 'admin' && (
                                        <Avatar className="w-8 h-8 border">
                                            <AvatarFallback>A</AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div className={`flex flex-col ${comment.authorType === 'admin' ? 'items-start' : 'items-end'}`}>
                                        <div className={`rounded-lg px-4 py-2 max-w-sm ${comment.authorType === 'admin' ? 'bg-muted' : 'bg-primary text-primary-foreground'}`}>
                                            <p className="text-sm">{comment.message}</p>
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {comment.author} &middot; {new Date(comment.timestamp).toLocaleTimeString()}
                                        </p>
                                    </div>
                                    {comment.authorType === 'resident' && (
                                        <Avatar className="w-8 h-8 border">
                                             <AvatarFallback>{report.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                    )}
                                </div>
                            ))
                        ) : (
                            <p className="text-muted-foreground italic text-center p-4 rounded-md bg-muted/50">
                                No discussion on this report yet. Start the conversation below.
                            </p>
                        )}
                    </div>
                </div>
            </CardContent>
            <CardFooter className="pt-6 border-t">
                <form onSubmit={handleCommentSubmit} className="w-full flex items-start gap-4">
                     <Avatar className="w-10 h-10 border">
                        <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                        <Textarea 
                            placeholder="Type your comment here..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            className="min-h-[80px]"
                        />
                         <Button type="submit" size="sm" disabled={!newComment.trim()}>
                            <Send className="mr-2" />
                            Post Comment
                        </Button>
                    </div>
                </form>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}
