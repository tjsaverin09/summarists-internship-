"use client";


import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import AudioPlayer from "@/src/components/AudioPlayer";

interface Book {
  id: string;
  title: string;
  author?: string;
  summary: string;
  bookDescription?: string;
}

export default function player() {
  const params = useParams();
  const [loading, setLoading] = useState<boolean>(false);
  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
    if (!id) return;

    const fetchBook = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(
          `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`
        );
        setBook(data);
      } catch (err) {
        console.error("Error fetching book", err);
      } finally {
        setLoading (false);
      }
    };

    fetchBook();
  }, [params] );
  
  if (loading) return <p>Loading book...</p>;
  if (!book) return <p>No book found</p>;

  return (
    <AudioPlayer 
      title={book.title}
      author={book.summary || "Unknown author"}
      text={book.summary || book.bookDescription || book.title}
    />
  );
}
