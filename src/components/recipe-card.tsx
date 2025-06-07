import { AspectRatio } from "@/components/ui/aspect-ratio";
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
  const formattedTags = tags ? tags.split(",") : [];
  return (
    <Card className="max-w-sm w-full">
      <CardHeader>
        <AspectRatio ratio={16 / 9}>
          <Image
            src={image}
            alt="Recipe Image"
            className="mx-auto rounded-md object-cover"
            width={150}
            height={200}
          />
        </AspectRatio>
        <CardTitle className="text-lg">{name}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          {formattedTags.map((tag) => (
            <p key={tag} className="text-sm text-muted-foreground cursor-pointer bg-background px-2 py-1 rounded-full">
              {tag}
            </p>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/recipe?i=${id}`} className="bg-main hover:bg-main/80 p-2 rounded-full">
          <p>See more</p>
        </Link>
      </CardFooter>
    </Card>
  );
}
