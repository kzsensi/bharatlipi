import Image from 'next/image';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

type PersonCardProps = {
  member: {
    name: string;
    role?: string;
    image?: ImagePlaceholder;
  };
};

export function PersonCard({ member }: PersonCardProps) {
  if (!member.image) {
    return null;
  }

  return (
    <div className="group text-center">
      <div className="relative">
        <Card className="overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-2xl group-hover:shadow-primary/20">
          <CardContent className="p-0">
            <div className="aspect-square overflow-hidden">
              <Image
                src={member.image.imageUrl}
                alt={`Portrait of ${member.name}`}
                width={400}
                height={400}
                data-ai-hint={member.image.imageHint}
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="mt-4 transition-transform duration-300 ease-in-out group-hover:-translate-y-2">
        <h3 className="text-lg font-semibold font-headline">{member.name}</h3>
      </div>
    </div>
  );
}
