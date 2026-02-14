'use client';

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const About = () => {
  const router = useRouter();
  return (
    <div className="about">
      <h1>This is a About-Page.</h1>
      <button onClick={() => router.push("/")}>Go to Home-Page</button>
      <Link href="/about/aboutClg">Go to Clg-About</Link>
      <Link href="/about/aboutTeach">Go to Clg-Teacher</Link>
    </div>
  );
};

export default About;
