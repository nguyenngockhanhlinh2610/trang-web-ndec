import { Badge } from "@/components/shared";
import type { NewsCategory } from "@/content/posts";

interface NewsCategoryBadgeProps {
  category: NewsCategory;
  onImage?: boolean;
}

const categoryVariantMap: Record<NewsCategory, "primary" | "accent" | "neutral"> = {
  "Hoạt động CLB": "primary",
  "Tuyển thành viên": "accent",
  "Chia sẻ kiến thức": "neutral",
  "Cuộc thi & Học thuật": "primary",
};

export function NewsCategoryBadge({
  category,
  onImage = false,
}: NewsCategoryBadgeProps) {
  return (
    <Badge
      variant={categoryVariantMap[category]}
      className={onImage ? "bg-surface/95 backdrop-blur-xs shadow-xs" : ""}
    >
      {category}
    </Badge>
  );
}
