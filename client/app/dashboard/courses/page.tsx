"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EllipsisVertical, Plus, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ICourse } from "@/app/types";

export default function CoursesPage() {
  const [courses, setCourses] = useState<ICourse[]>([]);

  const fetchData = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/college/courses`,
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

      setCourses(data.data);
    } catch (error) {
      toast.add({
        type: "error",
        description:
          error instanceof Error ? error.message : "someting went wrong!",
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Courses</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage and view all courses in your college.
          </p>
        </div>

        <Link href="/dashboard/courses/new">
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
            <h2 className="text-lg font-semibold">Course Directory</h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Search, filter and manage your course records.
            </p>
          </div>

          {/* Search and Fileter */}
          <div className="mb-3 flex items-center justify-between text-sm text-muted-foreground">
            <p>
              {courses.length} course
              {courses.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {/* table */}
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40">
                  <TableHead className="min-w-57.5">Course</TableHead>
                  <TableHead className="min-w-57.5">Duration</TableHead>
                  <TableHead className="min-w-50">Department</TableHead>
                  <TableHead className="min-w-25">Action</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {courses.length > 0 ? (
                  courses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell className="font-medium">
                        {course.name}
                      </TableCell>
                      <TableCell>{course.duration}</TableCell>
                      <TableCell>{course.department.name}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger>
                            <EllipsisVertical className="h-4 cursor-pointer" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuGroup>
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

                        <p className="font-medium">No courses found</p>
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
