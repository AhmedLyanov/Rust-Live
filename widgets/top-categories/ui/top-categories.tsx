import { Typography } from "@/shared/ui";
import { CategoryCard } from "@/entities/category";
import { getLiveCategories } from "@/entities/category/server";

export async function TopCategories() {
  const categories = await getLiveCategories();

  if (categories.length === 0) {
    return null;
  }

  return (
    <section className="flex flex-col gap-4">
      <Typography variant="heading-md" color="primary">
        Top Live Categories
      </Typography>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
