import { NextResponse } from "next/server";

const items = [
  { slug: 1, title: "Apple", body: "fdhsjfkldjsf" },
  { slug: 2, title: "Banana", body: "fdhsjfkldjsf" },
  { slug: 3, title: "Orange", body: "fdhsjfkldjsf" },
  { slug: 4, title: "Mango", body: "fdhsjfkldjsf" },
  { slug: 5, title: "Pineapple", body: "fdhsjfkldjsf" },
  { slug: 6, title: "Grapes", body: "fdhsjfkldjsf" },
  { slug: 7, title: "Strawberry", body: "fdhsjfkldjsf" },
  { slug: 8, title: "Watermelon", body: "fdhsjfkldjsf" },
  { slug: 9, title: "Cherry", body: "fdhsjfkldjsf" },
  { slug: 10, title: "Peach", body: "fdhsjfkldjsf" },
];

export async function GET() {
    return NextResponse.json(items)
}
