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
  return (
    <Card className="w-full max-w-sm">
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
        <p>{tags}</p>
      </CardContent>
      <CardFooter>
        <Link href={`/recipe?i=${id}`} className="bg-main hover:bg-main/80 p-2 rounded-full">
          <p>See more</p>
        </Link>
      </CardFooter>
    </Card>
  );
}
