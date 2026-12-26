"use client"
import { IStudent } from '@/app/types';
import { AvatarFallback, AvatarImage ,Avatar} from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from '@/components/ui/toast';
import { fallbackText, formatDate } from '@/lib/utils';
import { EllipsisVertical, Plus, Users } from 'lucide-react';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

export default function  StudentPage()  {

  const [students,setStudents]=useState<IStudent[]>([])
  console.log(students);

  async function fetchData() {
    try {
       const response = await fetch(
         `${process.env.NEXT_PUBLIC_API_URL}/college/students`,
         {
           headers: {
             authorization: `Bearer ${localStorage.getItem("token")}`,
           },
         },
       );
       const data = await response.json();
       if (!data.success) {
         throw new Error(data.message);
       }
       setStudents(data.data);
    } catch (error) {
      console.log(error,"error");
      toast.add({
      type:"error",
      description:error instanceof Error ? error.message : "something went wrong"
      })
    }
  }

  useEffect(()=>{
    fetchData()
  },[])

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Students</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage and view all students in your college.
          </p>
        </div>

        <Link href="/dashboard/students/new">
          <Button variant="outline" className="cursor-pointer">
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        </Link>
      </div>
      <Card className="border shadow">
        <CardContent>
          {/* Header */}
          <div className="mb-5">
            <h2 className="text-lg font-semibold">Student Directory</h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Search, filter and manage your student records.
            </p>
          </div>

          {/* Search and Fileter */}
          <div className="mb-3 flex items-center justify-between text-sm text-muted-foreground">
            <p>
              {students.length} student
              {students.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {/* table */}
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40">
                  <TableHead className="min-w-57.5">Student</TableHead>
                  <TableHead className="min-w-57.5">Roll Number</TableHead>
                  <TableHead className="min-w-50">Course</TableHead>
                  <TableHead className="min-w-27.5">Semester</TableHead>
                  <TableHead className="min-w-57.5">Enrollment Date</TableHead>
                  <TableHead className="min-w-25">Status</TableHead>
                  <TableHead className="min-w-25">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.length > 0 ? (
                  students.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={student.user.avatar || ""} />
                            <AvatarFallback>
                              {fallbackText(student.user.name)}
                            </AvatarFallback>
                          </Avatar>

                          <div className="min-w-0">
                            <p className="truncate font-medium">
                              {student.user.name}
                            </p>

                            <p className="truncate text-xs text-muted-foreground">
                              {student.user.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {student.roll_number}
                      </TableCell>
                      <TableCell>{student.course.name}</TableCell>
                      <TableCell>{student.semester}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(student.enrollment_date)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={student.user.is_active} />
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger>
                            <EllipsisVertical className="h-4 cursor-pointer" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuGroup>
                              <DropdownMenuItem>Profile</DropdownMenuItem>
                              <DropdownMenuItem>Edit</DropdownMenuItem>
                              <DropdownMenuItem className="text-red-500 focus:bg-red-100 focus:text-red-600">
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-40 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <Users className="h-8 w-8 text-muted-foreground/50" />

                        <p className="font-medium">No students found</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

const StatusBadge = ({ status }: { status: boolean }) => {
  return (
    <Badge
      className={
        status
          ? "bg-green-100 border-green-800 text-green-600"
          : "bg-red-100 border-red-800 text-red-600"
      }
    >
      {status ? "Active" : "Inactive"}
    </Badge>
  );
};