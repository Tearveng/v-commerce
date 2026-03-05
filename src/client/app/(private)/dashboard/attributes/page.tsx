"use client";
import { withAuth } from "@/app/components/HOC/WithAuth";
import { PermissionGuard } from "@/app/components/auth";
import { useGetAllAttributesQuery } from "@/app/store/apis/AttributeApi";
import { Loader2 } from "lucide-react";
import React from "react";
import AttributeAssignment from "./AttributeAssignment";
import AttributeForm from "./AttributeForm";
import AttributesBoardView from "./AttributesBoardView";
import DashboardHeader from "./DashboardHeader";

const AttributesDashboard: React.FC = () => {
  const { data, isLoading, error } = useGetAllAttributesQuery(undefined);
  console.log("attributes data => ", data);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin text-primary" size={32} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-red-600 bg-red-50 rounded-lg">
        Error loading attributes: {(error as any).message ?? "Unknown error"}
      </div>
    );
  }

  return (
    <PermissionGuard allowedRoles={["ADMIN", "SUPERADMIN"]}>
      <div className="p-6 min-w-full bg-gray-50 min-h-screen">
        <DashboardHeader />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Create Form */}
          <div className="lg:col-span-1">
            <AttributeForm />
          </div>

          {/* Right Column - Assignment & List */}
          <div className="lg:col-span-2 space-y-6">
            <AttributeAssignment attributes={data?.attributes || []} />
          </div>
        </div>
        <AttributesBoardView attributes={data?.attributes || []} />
      </div>
    </PermissionGuard>
  );
};

export default withAuth(AttributesDashboard);
