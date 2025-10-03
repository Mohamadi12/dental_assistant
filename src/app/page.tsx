"use client"
  
import { SignedOut, SignOutButton } from "@clerk/clerk-react";
import { SignedIn, SignUpButton } from "@clerk/nextjs";

const HomePage = () => {
  return (
    <div>
      <h1>Home page</h1>
      
      <SignedOut>
        <SignUpButton mode="modal">Sign Up</SignUpButton>
      </SignedOut>

      <SignedIn>
        <SignOutButton>Logout</SignOutButton>
      </SignedIn>

    </div>
  );
};

export default HomePage;
