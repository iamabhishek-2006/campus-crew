"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EllipsisVertical, Plus, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "@/components/ui/toast";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger} from "@/components/ui/dropdown-menu";
import { fallbackText, formatDate } from "@/lib/utils";
import { ITeacher } from "@/app/types";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<ITeacher[]>([]);
  console.log(teachers,"teachers here");
  const fetchData = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/college/teachers`,
        {
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      const data = await response.json();
      console.log(data,"data");
      if (!data.success) {
        throw new Error(data.message);
      }

      setTeachers(data.data);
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
          <h1 className="text-2xl font-semibold tracking-tight">Teachers</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage and view all teachers in your college.
          </p>
        </div>

        <Link href="/dashboard/teachers/new">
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
            <h2 className="text-lg font-semibold">Teacher Directory</h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Search, filter and manage your teacher records.
            </p>
          </div>

          {/* Search and Fileter */}
          <div className="mb-3 flex items-center justify-between text-sm text-muted-foreground">
            <p>
              {teachers.length} teacher
              {teachers.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {/* table */}
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40">
                  <TableHead className="min-w-57.5">Teacher</TableHead>
                  <TableHead className="min-w-57.5">Employee ID</TableHead>
                  <TableHead className="min-w-50">Department</TableHead>
                  <TableHead className="min-w-27.5">Designation</TableHead>
                  <TableHead className="min-w-57.5">Joined Date</TableHead>
                  <TableHead className="min-w-25">Status</TableHead>
                  <TableHead className="min-w-25">Action</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {teachers.length > 0 ? (
                  teachers.map((teacher) => (
                    <TableRow key={teacher.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={teacher.user?.avatar || ""} />
                            <AvatarFallback>
                              {fallbackText(teacher.user.name)}
                            </AvatarFallback>
                          </Avatar>

                          <div className="min-w-0">
                            <p className="truncate font-medium">
                              {teacher.user.name}
                            </p>

                            <p className="truncate text-xs text-muted-foreground">
                              {teacher.user.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {teacher.employee_id}
                      </TableCell>
                      <TableCell>{teacher.department.name}</TableCell>
                      <TableCell>{teacher.designation}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(teacher.joining_date)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={teacher.user.is_active} />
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

                        <p className="font-medium">No teachers found</p>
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
