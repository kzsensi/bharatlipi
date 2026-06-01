import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PersonCard } from './PersonCard';

const teamMembers = [
  {
    name: 'Krishna Ruhela',
    image: PlaceHolderImages.find((i) => i.id === 'team-member-1'),
  },
  {
    name: 'Kirti',
    image: PlaceHolderImages.find((i) => i.id === 'team-member-2'),
  },
  {
    name: 'Kritika Saxena',
    image: PlaceHolderImages.find((i) => i.id === 'team-member-3'),
  },
  {
    name: 'Lakshay Saraswat',
    image: PlaceHolderImages.find((i) => i.id === 'team-member-4'),
  },
  {
    name: 'Kartikey',
    image: PlaceHolderImages.find((i) => i.id === 'team-member-5'),
  },
];

export function TeamSection() {
  return (
    <section id="team" className="py-16 sm:py-24 bg-background/50">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Meet Us
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
          {teamMembers.map((member) => (
            <PersonCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
