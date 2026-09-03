import { Card, CardContent } from "../ui/card";

type Props = {
  icon: string;
  title: string;
  description: string;
  cta: string;
  bg: string;
};

const CategoryCard = ({ title, description, icon, cta, bg }: Props) => {
  return (
    <Card className="cursor-pointer rounded-2xl py-6 shadow-sm transition hover:-translate-y-1">
      <CardContent className="px-6">
        <div
          aria-hidden="true"
          className={`aspect-square w-full ${bg} mb-4 grid place-items-center rounded-xl text-5xl outline-1 outline-black/5 -outline-offset-1`}
        >
          {icon}
        </div>
        <div className="font-display font-semibold text-xl">{title}</div>
        <div className="mt-1 text-ink/60 text-sm">{description}</div>
        <div className="mt-3 font-bold text-sm text-terracotta">{cta}</div>
      </CardContent>
    </Card>
  );
};

export default CategoryCard;
