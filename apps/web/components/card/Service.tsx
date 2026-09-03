type Props = { icon: string; title: string; price: string };

const ServiceCard = ({ title, price, icon }: Props) => {
  return (
    <div className="rounded-2xl bg-cream/10 p-5">
      <div aria-hidden="true" className="mb-2 text-3xl">
        {icon}
      </div>
      <div className="font-display font-semibold text-lg">{title}</div>
      <div className="text-cream/70 text-sm">{price}</div>
    </div>
  );
};

export default ServiceCard;
