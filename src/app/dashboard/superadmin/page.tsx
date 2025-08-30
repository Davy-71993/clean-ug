"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, UserPlus, Users, Settings, Trash2, Edit } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const mockUsers = [
  { id: 'user-1', name: 'John Doe', email: 'john.doe@example.com', role: 'Admin' },
  { id: 'user-2', name: 'Jane Smith', email: 'jane.smith@example.com', role: 'Resident' },
  { id: 'user-3', name: 'Peter Jones', email: 'peter.jones@example.com', role: 'Resident' },
  { id: 'user-4', name: 'Aisha Ahmed', email: 'aisha.ahmed@example.com', role: 'Resident' },
  { id: 'user-5', name: 'Mike Brown', email: 'mike.brown@example.com', role: 'Admin' },
];

const initialSettings = {
  adminsCanDelete: true,
  residentsCanEdit: false,
  submissionsRestricted: true,
  adminsCanEditReports: true,
};

export default function SuperAdminPage() {
  const [users, setUsers] = useState(mockUsers);
  const [settings, setSettings] = useState(initialSettings);
  const { toast } = useToast();

  const toggleUserRole = (userId: string) => {
    setUsers(users.map(user => {
      if (user.id === userId) {
        const newRole = user.role === 'Admin' ? 'Resident' : 'Admin';
        toast({
          title: `User role changed`,
          description: `${user.name} is now a ${newRole}.`,
        });
        return { ...user, role: newRole };
      }
      return user;
    }));
  };
  
  const handleSettingChange = (key: keyof typeof settings) => {
      setSettings(prev => {
          const newValue = !prev[key];
          toast({
              title: `Setting updated`,
              description: `"${key}" has been ${newValue ? 'enabled' : 'disabled'}.`,
          })
          return {...prev, [key]: newValue }
      });
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center">
              <Shield className="mr-3 h-8 w-8 text-primary" />
              Super Admin Panel
            </h1>
            <p className="text-muted-foreground">Manage users and application-wide settings.</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/dashboard/admin">
              <ArrowLeft className="mr-2" />
              Back to Admin Dashboard
            </Link>
          </Button>
        </header>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center"><Users className="mr-2"/>User Management</CardTitle>
                    <CardDescription>Promote residents to admins or demote them.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>User</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map(user => (
                            <TableRow key={user.id}>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium">{user.name}</p>
                                            <p className="text-sm text-muted-foreground">{user.email}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>{user.role}</TableCell>
                                <TableCell className="text-right">
                                <Button
                                    variant={user.role === 'Admin' ? 'secondary' : 'default'}
                                    size="sm"
                                    onClick={() => toggleUserRole(user.id)}
                                >
                                    <UserPlus className="mr-2" />
                                    {user.role === 'Admin' ? 'Demote' : 'Promote'}
                                </Button>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center"><Settings className="mr-2"/>Permission Settings</CardTitle>
                    <CardDescription>Control what different user roles can do across the app.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-2">
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                        <div>
                            <Label htmlFor="adminsCanDelete" className="font-semibold flex items-center"><Trash2 className="mr-2 h-4 w-4"/>Admins Can Delete Reports</Label>
                            <p className="text-sm text-muted-foreground">Allow admins to permanently delete waste reports.</p>
                        </div>
                        <Switch id="adminsCanDelete" checked={settings.adminsCanDelete} onCheckedChange={() => handleSettingChange('adminsCanDelete')} />
                    </div>
                     <div className="flex items-center justify-between p-4 rounded-lg border">
                        <div>
                            <Label htmlFor="adminsCanEditReports" className="font-semibold flex items-center"><Edit className="mr-2 h-4 w-4"/>Admins Can Edit Reports</Label>
                            <p className="text-sm text-muted-foreground">Allow admins to edit the content of any report.</p>
                        </div>
                        <Switch id="adminsCanEditReports" checked={settings.adminsCanEditReports} onCheckedChange={() => handleSettingChange('adminsCanEditReports')} />
                    </div>
                     <div className="flex items-center justify-between p-4 rounded-lg border">
                        <div>
                            <Label htmlFor="residentsCanEdit" className="font-semibold flex items-center"><Edit className="mr-2 h-4 w-4"/>Residents Can Edit Own Reports</Label>
                            <p className="text-sm text-muted-foreground">Allow residents to edit their own reports after submission.</p>
                        </div>
                        <Switch id="residentsCanEdit" checked={settings.residentsCanEdit} onCheckedChange={() => handleSettingChange('residentsCanEdit')} />
                    </div>
                     <div className="flex items-center justify-between p-4 rounded-lg border">
                        <div>
                            <Label htmlFor="submissionsRestricted" className="font-semibold flex items-center"><UserPlus className="mr-2 h-4 w-4"/>Restrict Submissions</Label>
                            <p className="text-sm text-muted-foreground">Only allow registered and logged-in users to submit reports.</p>
                        </div>
                        <Switch id="submissionsRestricted" checked={settings.submissionsRestricted} onCheckedChange={() => handleSettingChange('submissionsRestricted')} />
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
