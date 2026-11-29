"use client";
import React from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { X } from "lucide-react";
import { redirect } from "next/navigation";
import { getTokenFromClient } from "@/lib/clientToken";

const DeleteEvent = ({ Data }) => {
  const handleCancelEvent = async () => {
    const token = await getTokenFromClient();

    const res = await fetch(`http://localhost:5000/createEvent/${Data._id}`, {
      method: "DELETE",
       headers:{
      authorization:`Bearer ${token}`}
    });

    if (!res.ok) {
      throw new Error("Failed to cancel booking");
    }

    const data = await res.json();

    if (data) {
      redirect("/upcomingEvent");
    }

    console.log(data);
  };
  return (
    <div>
      <Button
        onClick={handleCancelEvent}
        variant="outline"
        className="h-11 rounded-full border-red-200 bg-red-50 px-6 font-semibold text-red-600 hover:bg-red-100"
      >
        <X className="mr-2 h-4 w-4" />
        Cancel Event
      </Button>
    </div>
  );
};

export default DeleteEvent;
