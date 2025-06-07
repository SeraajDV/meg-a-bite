import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

type RecipeCardProps = {
  id: string;
  tags: string | null;
  name: string;
  image: string;
};

export default function RecipeCard({ id, tags, name, image }: RecipeCardProps) {
  const formattedTags = tags ? tags.split(",").sort() : [];
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <Image
          src={image}
          alt="Recipe Image"
          className="mx-auto rounded-md object-cover"
          width={150}
          height={200}
        />
        <CardTitle className="text-lg">{name}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          {formattedTags.map((tag) => (
            <p
              key={tag}
              className="text-muted-foreground bg-background cursor-pointer rounded-full px-2 py-1 text-sm"
            >
              {tag}
            </p>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Link
          href={`/recipe?i=${id}`}
          className="bg-main hover:bg-main/80 rounded-full p-2"
        >
          <p>See more</p>
        </Link>
      </CardFooter>
    </Card>
  );
}
