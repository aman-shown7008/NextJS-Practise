'use client'

import Image from "next/image";
import styles from "./page.module.css";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const[name, setName] = useState("Anil");
  const router = useRouter();

  function hello(){
    setName((prev) => prev === "Anil" ? "Joy Boy" : "Anil");
  }

  const redirectParam = (name) => {
    router.push(name);
  }
  
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Hello....... {name}</h1>
        <button onClick={hello}>Click Me</button>
        <Link href="/login">Go to Login-Page</Link>
        <button onClick={() => redirectParam("/login")}>Click Me-1</button>
        <button onClick={() => redirectParam("/about")}>Click Me-2</button>
        <button onClick={() => redirectParam("/about/aboutClg")}>Click Me-3</button>
      </main>
    </div>
  );
}