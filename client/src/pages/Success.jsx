import React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();


  return (
  <div>
  <Alert className="flex justify-center mt-[10%] p-6 text-center w-fit ml-[38%] bg-green-50 rounded-2xl shadow-md">
    <div className="flex flex-col items-center justify-center  text-green-500 gap-4">
      <CheckCircle2 className="animate-bounce h-16 w-16" />
      <AlertTitle className="text-2xl font-bold text-green-700">
        Order Successful! 
      </AlertTitle>
      <AlertDescription className="text-green-800 text-base">
        Thank you for your purchase.<br />
        Your order has been placed successfully.
      </AlertDescription>
      <Button
        variant="outline"
        onClick={() => navigate("/")}
        className="mt-2"
      >
        Back to Home
      </Button>
    </div>
  </Alert>
</div>


  );
};

export default Success;

 
