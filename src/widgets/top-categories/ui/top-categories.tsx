import { Typography } from "@/src/shared/ui";
import { CategoryCard, type Category } from "@/src/entities/category";

const MOCK_CATEGORIES: Category[] = [
  {
    id: "1",
    slug: "just-chatting",
    title: "Just Chatting",
    viewers: 154208,
    tag: "IRL",
  },
  {
    id: "2",
    slug: "the-witcher-3",
    title: "The Witcher 3: Wild Hunt",
    viewers: 88410,
    tag: "RPG",
  },
  {
    id: "3",
    slug: "gta-v",
    title: "Grand Theft Auto V",
    viewers: 53094,
    tag: "Action",
  },
  {
    id: "4",
    slug: "overwatch",
    title: "Overwatch",
    viewers: 21877,
    tag: "Sports",
  },
  {
    id: "5",
    slug: "warzone",
    title: "Call of Duty: Warzone",
    viewers: 19340,
    tag: "Shooter",
  },
  {
    id: "6",
    slug: "tanks-blitz",
    title: "Tanks Blitz",
    viewers: 14820,
    tag: "Action",
  },
];

export function TopCategories() {
  return (
    <section className="flex flex-col gap-4">
      <Typography variant="heading-md" color="primary">
        Top Live Categories
      </Typography>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {MOCK_CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
