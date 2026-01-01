"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ArrowRight, Loader2, PlusCircle } from "lucide-react";
import React, { useState } from "react";
import { BarLoader } from "react-spinners";
import { Label } from "recharts";

const SplitPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [expenseDescription, setExpenseDescription] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  const handleAddExpense = () => {
    // Here you would handle the logic to add the expense, e.g., to a database.
    // For this example, we will just simulate a loading state.
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setExpenseDescription("");
      setExpenseAmount("");
    }, 2000);
  };

  return (
    <div className="bg-white min-h-screen p-8 md:p-12 font-sans">
      {isLoading ? (
        <div className="w-full flex flex-col justify-center items-center h-screen">
          <div className="bar-loader-container mb-4">
            <div className="bar-loader-bar"></div>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl md:text-5xl font-bold gradient-title">
              Splits
            </h1>
            <Popover>
              <PopoverTrigger asChild>
                <Button className="rounded-full bg-black text-white hover:bg-gray-800 transition-colors duration-200">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add expense
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4 rounded-lg shadow-lg">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-lg">Add a new expense</h4>
                    <p className="text-sm text-muted-foreground">
                      Enter the details for your new expense.
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <Input
                      id="description"
                      placeholder="e.g., Dinner with friends"
                      value={expenseDescription}
                      onChange={(e) => setExpenseDescription(e.target.value)}
                    />
                    <Label htmlFor="amount">Amount</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="e.g., 50.00"
                      value={expenseAmount}
                      onChange={(e) => setExpenseAmount(e.target.value)}
                    />
                  </div>
                  <Button onClick={handleAddExpense}>
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowRight className="mr-2 h-4 w-4" />
                    )}
                    Add Expense
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="rounded-2xl p-6 shadow-md border-2 border-gray-100 transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-0">
                <h3 className="text-gray-500 text-sm font-semibold mb-2">
                  Total Balance
                </h3>
                <h2 className="text-3xl font-bold text-green-600">+$212.65</h2>
                <p className="text-sm text-gray-500 mt-1">You are owed money</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl p-6 shadow-md border-2 border-gray-100 transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-0">
                <h3 className="text-gray-500 text-sm font-semibold mb-2">
                  You are owed
                </h3>
                <h2 className="text-3xl font-bold text-green-600">$1087.65</h2>
                <p className="text-sm text-gray-500 mt-1">From 1 people</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl p-6 shadow-md border-2 border-gray-100 transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-0">
                <h3 className="text-gray-500 text-sm font-semibold mb-2">
                  You owe
                </h3>
                <h2 className="text-3xl font-bold text-blue-600">$875.00</h2>
                <p className="text-sm text-gray-500 mt-1">To 1 people</p>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default SplitPage;
